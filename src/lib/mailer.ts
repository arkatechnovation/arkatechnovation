import nodemailer, { type Transporter } from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';
import { buildEmailTemplate, type FormSubmissionPayload } from './email-templates';

/**
 * Primary recipient email for website form submissions.
 * Default: info@arkatechnovation.com
 * Can be overridden via NOTIFICATION_EMAIL environment variable.
 */
export function getTargetEmail(): string {
  return process.env.NOTIFICATION_EMAIL?.trim() || 'info@arkatechnovation.com';
}

export const TARGET_EMAIL = getTargetEmail();

export interface SendResult {
  isTest?: boolean;
  success: boolean;
  messageId?: string;
  previewUrl?: string;
  recipient: string;
  error?: string;
}

interface TransporterBundle {
  transporter: Transporter<SMTPTransport.SentMessageInfo | any>;
  isTest: boolean;
  from: string;
  mode: 'smtp' | 'gmail' | 'ethereal' | 'json';
}

/**
 * Creates the appropriate nodemailer transporter based on environment variables.
 */
async function getTransporter(): Promise<TransporterBundle> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const parsedPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 465;
  const port = Number.isFinite(parsedPort) ? parsedPort : 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === 'true'
      : port === 465;

  // 1. Live SMTP credentials provided (ARKA Private Mail, cPanel, Hostinger, Zoho, Brevo, AWS SES, etc.)
  if (host && user && pass) {
    const fromName = process.env.SMTP_FROM_NAME?.trim() || 'ARKA Technovation';
    return {
      transporter: nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
        tls: {
          minVersion: 'TLSv1.2',
        },
      }),
      isTest: false,
      from: process.env.SMTP_FROM?.trim() || `"${fromName}" <${user}>`,
      mode: 'smtp',
    };
  }

  // 2. Gmail service shortcut (if GMAIL_USER and GMAIL_APP_PASSWORD are provided)
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (gmailUser && gmailPass) {
    return {
      transporter: nodemailer.createTransport({
        service: 'gmail',
        auth: { user: gmailUser, pass: gmailPass },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
      }),
      isTest: false,
      from: `"ARKA Technovation" <${gmailUser}>`,
      mode: 'gmail',
    };
  }

  // 3. Development / Sandbox fallback using Ethereal Email
  // Automatically creates a temporary test account so the user can preview the exact email in browser
  try {
    const testAccount = await nodemailer.createTestAccount();
    return {
      transporter: nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
      }),
      isTest: true,
      from: `"ARKA Technovation Form Bot" <${testAccount.user}>`,
      mode: 'ethereal',
    };
  } catch (err) {
    console.warn('[MAILER] Could not create Ethereal test account, using json transport:', err);
    return {
      transporter: nodemailer.createTransport({ jsonTransport: true }),
      isTest: true,
      from: '"ARKA Technovation" <info@arkatechnovation.com>',
      mode: 'json',
    };
  }
}

/**
 * Verifies the configured SMTP / mail transport handshake and authentication.
 */
export async function verifyMailerConnection(): Promise<{
  verified: boolean;
  mode: TransporterBundle['mode'];
  from: string;
  recipient: string;
  error?: string;
}> {
  const recipient = getTargetEmail();
  const { transporter, mode, from } = await getTransporter();
  try {
    await transporter.verify();
    return { verified: true, mode, from, recipient };
  } catch (error: any) {
    return {
      verified: false,
      mode,
      from,
      recipient,
      error: error?.message || 'SMTP verification failed',
    };
  }
}

/**
 * Dispatches a form submission email to TARGET_EMAIL
 */
export async function sendFormEmail(payload: FormSubmissionPayload): Promise<SendResult> {
  const recipient = getTargetEmail();
  try {
    const { subject, html, text } = buildEmailTemplate(payload);
    const { transporter, isTest, from } = await getTransporter();

    const mailOptions = {
      from,
      to: recipient,
      replyTo: payload.email,
      subject,
      html,
      text,
    };

    const info = await transporter.sendMail(mailOptions);
    let previewUrl: string | undefined;

    if (isTest && info && payload.formType !== 'contact') {
      previewUrl = nodemailer.getTestMessageUrl(info) || undefined;
      console.log('────────────────────────────────────────────────────────────────────');
      console.log(`[FORM SUBMISSION RECEIVED] -> Target: ${recipient}`);
      console.log(`Subject: ${subject}`);
      console.log(`From Client: ${payload.name} <${payload.email}>`);
      if (previewUrl) {
        console.log(`📧 View Live Email Preview (Ethereal): ${previewUrl}`);
      }
      console.log('────────────────────────────────────────────────────────────────────');
    } else if (!isTest) {
      console.log(`[FORM DISPATCH] Email successfully sent to ${recipient} (Message ID: ${info.messageId})`);
    }

    return {
      success: true,
      isTest,
      messageId: info.messageId,
      previewUrl,
      recipient,
    };
  } catch (error: any) {
    console.error('[MAILER ERROR] Failed to send form email:', payload.formType === 'contact' ? error?.code : error);
    return {
      success: false,
      recipient,
      error: error?.message || 'Failed to dispatch email',
    };
  }
}
