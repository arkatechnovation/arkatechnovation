/**
 * ARKA Technovation Private Limited
 * Minimalist, Subtle & Editorial HTML Email Templates
 *
 * Polished from the original website email template with inline CSS,
 * official public ARKA logo URL (no attachments), and clean visual hierarchy.
 */

export interface FormSubmissionPayload {
  formType: 'contact' | 'career' | 'news-pitch' | 'service-audit' | 'general';
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
  // Career-specific
  discipline?: string;
  portfolio?: string;
  // Contact/Services-specific
  services?: string[];
  serviceName?: string;
  budget?: string;
  timeline?: string;
  // News-pitch-specific
  topic?: string;
  announcementType?: string;
  // Metadata
  pageUrl?: string;
  submittedAt?: string;
  ip?: string;
}

export interface EmailTemplateOptions {
  logoSrc?: string;
}

const BRAND_NAME = 'ARKA Technovation';
const BRAND_WEBSITE = 'https://www.arkatechnovation.com';
const PUBLIC_LOGO_URL = `${BRAND_WEBSITE}/images/logo/arka-logo-black.png`;

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const CSS = {
  label: `font-family: ${FONT_STACK}; font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: #8E8E93; margin-bottom: 5px;`,
  valueName: `font-family: ${FONT_STACK}; font-size: 15px; font-weight: 600; color: #111827; line-height: 1.45;`,
  value: `font-family: ${FONT_STACK}; font-size: 14px; font-weight: 500; color: #1C1C1E; line-height: 1.5;`,
  subMeta: `font-family: ${FONT_STACK}; font-size: 12.5px; color: #6B7280; margin-top: 3px; line-height: 1.45;`,
  pill: `display: inline-block; padding: 4px 11px; border-radius: 9999px; font-family: ${FONT_STACK}; font-size: 11.5px; font-weight: 500; color: #3F3F46; background-color: #FAFAFA; border: 1px solid #E4E4E7; margin: 2px 5px 4px 0;`,
  quoteBox: `font-family: ${FONT_STACK}; background-color: #FAFAFA; border: 1px solid #ECECEC; border-radius: 10px; padding: 16px 18px; font-size: 13.5px; line-height: 1.65; color: #27272A; white-space: pre-wrap; margin: 0;`,
  btnPrimary: `display: inline-block; background-color: #18181B; color: #FFFFFF; text-decoration: none; font-family: ${FONT_STACK}; font-size: 13px; font-weight: 500; padding: 10px 22px; border-radius: 9999px; line-height: 1.2;`,
  btnSecondary: `display: inline-block; background-color: #FFFFFF; color: #27272A; text-decoration: none; font-family: ${FONT_STACK}; font-size: 13px; font-weight: 500; padding: 9px 20px; border-radius: 9999px; border: 1px solid #E4E4E7; line-height: 1.2;`,
};

function sanitizeHeader(str?: string): string {
  if (!str) return '';
  return str.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function safeHttpUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

function renderTwoColSenderRow({
  leftLabel,
  leftTitle,
  leftSub,
  leftSubTone = '#6B7280',
  rightLabel,
  email,
  phone,
}: {
  leftLabel: string;
  leftTitle: string;
  leftSub?: string;
  leftSubTone?: string;
  rightLabel: string;
  email: string;
  phone?: string;
}): string {
  return `
    <!-- INFO ROW -->
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 22px; border-bottom: 1px solid #F4F4F6;">
      <tr>
        <td width="50%" valign="top" style="padding: 0 14px 18px 0;">
          <div style="${CSS.label}">${escapeHtml(leftLabel)}</div>
          <div style="${CSS.valueName}">${escapeHtml(leftTitle)}</div>
          ${leftSub ? `<div style="font-family: ${FONT_STACK}; font-size: 12.5px; color: ${leftSubTone}; margin-top: 3px; line-height: 1.45;">${escapeHtml(leftSub)}</div>` : ''}
        </td>
        <td width="50%" valign="top" style="padding: 0 0 18px 0;">
          <div style="${CSS.label}">${escapeHtml(rightLabel)}</div>
          <div style="${CSS.value}">
            <a href="mailto:${escapeHtml(email)}" style="color: #111827; text-decoration: underline; font-weight: 500;">
              ${escapeHtml(email)}
            </a>
          </div>
          ${
            phone
              ? `<div style="${CSS.subMeta}"><a href="tel:${escapeHtml(phone)}" style="color: #6B7280; text-decoration: none;">${escapeHtml(phone)}</a></div>`
              : ''
          }
        </td>
      </tr>
    </table>`;
}

function renderMessageBox(label: string, content: string): string {
  return `
    <div style="margin-bottom: 26px;">
      <div style="${CSS.label} margin-bottom: 7px;">${escapeHtml(label)}</div>
      <div style="${CSS.quoteBox}">${escapeHtml(content)}</div>
    </div>`;
}

function renderActionSection(
  buttons: Array<{ href: string; label: string; primary?: boolean; external?: boolean }>
): string {
  const buttonsHtml = buttons
    .map((btn, idx) => {
      const style = btn.primary ? CSS.btnPrimary : CSS.btnSecondary;
      const spacing = idx < buttons.length - 1 ? 'margin-right: 8px;' : '';
      const targetAttr = btn.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${escapeHtml(btn.href)}"${targetAttr} style="${style} ${spacing}">${btn.label}</a>`;
    })
    .join('');

  return `
    <!-- ACTIONS -->
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="padding-top: 4px;">
      <tr>
        <td align="left">${buttonsHtml}</td>
      </tr>
    </table>`;
}

/**
 * Base layout: Clean, minimal card with official ARKA logo
 */
function emailLayout({
  preheader,
  title,
  subtitle,
  bodyContent,
  logoSrc = PUBLIC_LOGO_URL,
}: {
  preheader: string;
  title: string;
  subtitle: string;
  bodyContent: string;
  logoSrc?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light only">
  <title>${escapeHtml(title)}</title>
  <style>
    :root { color-scheme: light only; supported-color-schemes: light only; }
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    @media only screen and (max-width: 600px) {
      .card { width: 100% !important; border-radius: 0 !important; border-left: none !important; border-right: none !important; }
      .px-responsive { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 36px 0; width: 100% !important; background-color: #F8F9FA; font-family: ${FONT_STACK}; -webkit-font-smoothing: antialiased;">
  <!-- Hidden preheader text -->
  <div style="display: none; font-size: 1px; color: #F8F9FA; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
    <tr>
      <td align="center" style="padding: 12px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="card" style="max-width: 580px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #EAEAEA; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);">

          <!-- SUBTLE MINIMALIST HEADER WITH OFFICIAL ARKA LOGO -->
          <tr>
            <td style="padding: 22px 32px 18px 32px; border-bottom: 1px solid #F0F0F2; background-color: #FFFFFF;" class="px-responsive">
              <a href="${BRAND_WEBSITE}" target="_blank" rel="noopener noreferrer" style="display: inline-block; text-decoration: none;">
                <img src="${escapeHtml(logoSrc)}" alt="${BRAND_NAME}" width="112" height="61" style="display: block; width: 112px; height: auto; max-width: 112px; border: 0; outline: none; text-decoration: none;" />
              </a>
            </td>
          </tr>

          <!-- TITLE & SUMMARY -->
          <tr>
            <td style="padding: 28px 32px 14px 32px;" class="px-responsive">
              <h1 style="margin: 0; font-family: ${FONT_STACK}; font-size: 21px; font-weight: 600; color: #111827; letter-spacing: -0.02em; line-height: 1.35;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin: 6px 0 0 0; font-family: ${FONT_STACK}; font-size: 13px; color: #6B7280; font-weight: 400; line-height: 1.55;">
                ${escapeHtml(subtitle)}
              </p>
            </td>
          </tr>

          <!-- MAIN CONTENT BODY -->
          <tr>
            <td style="padding: 12px 32px 32px 32px;" class="px-responsive">
              ${bodyContent}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 1. Contact / Project Proposal Template
 */
export function renderContactEmail(
  p: FormSubmissionPayload,
  options?: EmailTemplateOptions
): { subject: string; html: string; text: string } {
  const safeName = sanitizeHeader(p.name);
  const safeCompany = sanitizeHeader(p.company);
  const subject = `[Project Inquiry] ${safeName}${safeCompany ? ` · ${safeCompany}` : ''}`;
  const preheader = `Inquiry from ${safeName}${safeCompany ? ` (${safeCompany})` : ''}: ${(p.message || '').slice(0, 90)}`;

  const servicesHtml =
    p.services && p.services.length > 0
      ? p.services.map((s) => `<span style="${CSS.pill}">${escapeHtml(s)}</span>`).join('')
      : `<span style="font-family: ${FONT_STACK}; font-size: 13px; color: #9CA3AF;">Not specified</span>`;

  const paramsHtml =
    p.budget || p.timeline
      ? `
    <div style="margin-bottom: 22px;">
      <div style="${CSS.label} margin-bottom: 6px;">Budget &amp; Timeline</div>
      <div style="font-family: ${FONT_STACK}; font-size: 13px; color: #3F3F46;">
        ${[p.budget && `Budget: ${escapeHtml(p.budget)}`, p.timeline && `Timeline: ${escapeHtml(p.timeline)}`].filter(Boolean).join(' &nbsp;&middot;&nbsp; ')}
      </div>
    </div>`
      : '';

  const buttons: Array<{ href: string; label: string; primary?: boolean }> = [
    {
      href: `mailto:${p.email}?subject=Re:%20ARKA%20Technovation%20Project%20Proposal`,
      label: `Reply to ${escapeHtml(p.name.split(' ')[0] || 'Client')} &rarr;`,
      primary: true,
    },
  ];
  if (p.phone) {
    const digits = p.phone.replace(/[^0-9]/g, '');
    if (digits) {
      buttons.push({ href: `https://wa.me/${digits}`, label: 'WhatsApp' });
    }
  }

  const bodyContent = `
    ${renderTwoColSenderRow({
      leftLabel: 'Client',
      leftTitle: p.name,
      leftSub: p.company || undefined,
      rightLabel: 'Work Email',
      email: p.email,
      phone: p.phone,
    })}

    <!-- CAPABILITIES REQUIRED -->
    <div style="margin-bottom: 22px;">
      <div style="${CSS.label} margin-bottom: 7px;">Requested Capabilities</div>
      <div>${servicesHtml}</div>
    </div>

    ${paramsHtml}

    ${renderMessageBox('Project Notes & Goals', p.message || 'No description provided')}

    ${renderActionSection(buttons)}
  `;

  const html = emailLayout({
    preheader,
    title: 'New Project Proposal Request',
    subtitle: 'A prospective client has submitted a proposal request through the website.',
    bodyContent,
    logoSrc: options?.logoSrc,
  });

  const text = `
NEW PROJECT INQUIRY
Client: ${p.name}
Company: ${p.company || 'N/A'}
Email: ${p.email}
Phone: ${p.phone || 'N/A'}
Capabilities: ${(p.services || []).join(', ') || 'N/A'}${p.budget ? `\nBudget: ${p.budget}` : ''}${p.timeline ? `\nTimeline: ${p.timeline}` : ''}

Project Notes:
${p.message || 'N/A'}
  `.trim();

  return { subject, html, text };
}

/**
 * 2. Career / Talent Application Template
 */
export function renderCareerEmail(
  p: FormSubmissionPayload,
  options?: EmailTemplateOptions
): { subject: string; html: string; text: string } {
  const safeName = sanitizeHeader(p.name);
  const discipline = sanitizeHeader(p.discipline) || 'General Application';
  const subject = `[Talent Application] ${safeName} — ${discipline}`;
  const preheader = `New application from ${safeName} for ${discipline}`;

  const portfolioUrl = safeHttpUrl(p.portfolio);
  const portfolioHtml = portfolioUrl
    ? `<a href="${escapeHtml(portfolioUrl)}" target="_blank" rel="noopener noreferrer" style="font-family: ${FONT_STACK}; font-size: 13.5px; color: #111827; font-weight: 500; text-decoration: underline; word-break: break-all;">${escapeHtml(portfolioUrl)} &nearr;</a>`
    : p.portfolio
      ? `<span style="font-family: ${FONT_STACK}; font-size: 13.5px; color: #27272A;">${escapeHtml(p.portfolio)}</span>`
      : `<span style="font-family: ${FONT_STACK}; font-size: 13px; color: #9CA3AF;">None provided</span>`;

  const buttons: Array<{ href: string; label: string; primary?: boolean; external?: boolean }> = [];
  if (portfolioUrl) {
    buttons.push({ href: portfolioUrl, label: 'Open Portfolio &nearr;', primary: true, external: true });
    buttons.push({ href: `mailto:${p.email}?subject=Re:%20ARKA%20Technovation%20Application`, label: 'Email Candidate' });
  } else {
    buttons.push({
      href: `mailto:${p.email}?subject=Re:%20ARKA%20Technovation%20Application`,
      label: 'Email Candidate &rarr;',
      primary: true,
    });
  }

  const bodyContent = `
    ${renderTwoColSenderRow({
      leftLabel: 'Candidate',
      leftTitle: p.name,
      leftSub: discipline,
      leftSubTone: '#4B5563',
      rightLabel: 'Contact',
      email: p.email,
      phone: p.phone,
    })}

    <!-- PORTFOLIO LINK -->
    <div style="margin-bottom: 22px;">
      <div style="${CSS.label} margin-bottom: 7px;">Portfolio &amp; Craft Links</div>
      <div style="background-color: #FAFAFA; border: 1px solid #ECECEC; border-radius: 10px; padding: 12px 16px;">
        ${portfolioHtml}
      </div>
    </div>

    ${renderMessageBox('Hardest Problem Solved', p.message || 'No additional note provided')}

    ${renderActionSection(buttons)}
  `;

  const html = emailLayout({
    preheader,
    title: 'New Talent Application & Profile',
    subtitle: 'A prospective craft specialist has submitted their credentials for review.',
    bodyContent,
    logoSrc: options?.logoSrc,
  });

  const text = `
NEW TALENT APPLICATION
Candidate: ${p.name}
Discipline: ${discipline}
Email: ${p.email}
Phone: ${p.phone || 'N/A'}
Portfolio: ${p.portfolio || 'N/A'}

Hardest Problem Solved / Message:
${p.message || 'N/A'}
  `.trim();

  return { subject, html, text };
}

/**
 * 3. Corporate World News & Story Pitch Template
 */
export function renderNewsPitchEmail(
  p: FormSubmissionPayload,
  options?: EmailTemplateOptions
): { subject: string; html: string; text: string } {
  const safeName = sanitizeHeader(p.name);
  const company = sanitizeHeader(p.company) || 'Corporate Leader';
  const subject = `[Editorial Pitch] ${safeName} · ${company}`;
  const preheader = `Editorial story pitch from ${safeName} at ${company}`;

  const bodyContent = `
    ${renderTwoColSenderRow({
      leftLabel: 'Executive',
      leftTitle: p.name,
      leftSub: company,
      leftSubTone: '#4B5563',
      rightLabel: 'Corporate Email',
      email: p.email,
    })}

    ${renderMessageBox('Announcement / Topic Description', p.topic || p.message || 'No description provided')}

    ${renderActionSection([
      {
        href: `mailto:${p.email}?subject=Re:%20Corporate%20World%20News%20Story%20Pitch`,
        label: 'Reply to Executive &rarr;',
        primary: true,
      },
    ])}
  `;

  const html = emailLayout({
    preheader,
    title: 'Corporate World News Story Pitch',
    subtitle: 'An executive has pitched an announcement or leadership interview.',
    bodyContent,
    logoSrc: options?.logoSrc,
  });

  const text = `
CORPORATE WORLD NEWS STORY PITCH
Executive: ${p.name}
Company: ${company}
Email: ${p.email}

Story / Topic Description:
${p.topic || p.message || 'N/A'}
  `.trim();

  return { subject, html, text };
}

/**
 * 4. Service Audit & Consultation Request Template
 */
export function renderServiceAuditEmail(
  p: FormSubmissionPayload,
  options?: EmailTemplateOptions
): { subject: string; html: string; text: string } {
  const safeName = sanitizeHeader(p.name);
  const service = sanitizeHeader(p.serviceName) || 'Growth & Engineering';
  const subject = `[Audit Request] ${safeName} · ${service}`;
  const preheader = `Audit request from ${safeName} for ${service}`;

  const bodyContent = `
    ${renderTwoColSenderRow({
      leftLabel: 'Inquirer',
      leftTitle: p.name,
      leftSub: service,
      leftSubTone: '#4B5563',
      rightLabel: 'Contact',
      email: p.email,
      phone: p.phone,
    })}

    ${renderMessageBox('Audit Scope & Benchmarks', p.message || 'No additional note provided')}

    ${renderActionSection([
      {
        href: `mailto:${p.email}?subject=Re:%20ARKA%20Technovation%20Audit%20Consultation`,
        label: 'Reply to Client &rarr;',
        primary: true,
      },
    ])}
  `;

  const html = emailLayout({
    preheader,
    title: 'New Service Audit Request',
    subtitle: 'A prospective client has requested a technical review or growth audit.',
    bodyContent,
    logoSrc: options?.logoSrc,
  });

  const text = `
NEW SERVICE AUDIT REQUEST
Client: ${p.name}
Service: ${service}
Email: ${p.email}
Phone: ${p.phone || 'N/A'}

Message / Scope:
${p.message || 'N/A'}
  `.trim();

  return { subject, html, text };
}

/**
 * Dispatcher function to select the appropriate template
 */
export function buildEmailTemplate(
  payload: FormSubmissionPayload,
  options?: EmailTemplateOptions
): { subject: string; html: string; text: string } {
  switch (payload.formType) {
    case 'career':
      return renderCareerEmail(payload, options);
    case 'news-pitch':
      return renderNewsPitchEmail(payload, options);
    case 'service-audit':
      return renderServiceAuditEmail(payload, options);
    case 'contact':
    case 'general':
    default:
      return renderContactEmail(payload, options);
  }
}
