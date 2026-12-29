import { createHash, randomUUID } from 'node:crypto';
import { mkdir, open, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isIP } from 'node:net';
import { contactError } from './contact';
import { forwardEnquiryToFounderCRM, type FounderEnquiry } from './founder-crm';
import { sendFormEmail } from './mailer';

const limits = new Map<string, number>();
let reset = 0;
const busy = new Set<string>();
type Receipt = { hash: string; email: boolean; crm: boolean };
const fallback = new Map<string, Receipt>();

function failure(status: number, error = 'Unable to submit your enquiry. Please try again.') {
  return Response.json({ success: false, error }, { status });
}

export async function submitContact(body: Record<string, any>, headers: Headers) {
  const address = headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0].trim();
  const ip = address && isIP(address) ? address : 'unknown';
  if (Date.now() >= reset) {
    limits.clear();
    reset = Date.now() + 60000;
  }
  const count = (limits.get(ip) || 0) + 1;
  limits.set(ip, count);
  if (count > (ip === 'unknown' ? 60 : 10)) return failure(429, 'Please try again in a minute.');

  const error = contactError(body);
  if (error) return failure(400, error);
  const id = body.submissionId ?? randomUUID();
  if (typeof id !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id))
    return failure(400, 'Invalid submission identifier.');

  const fields = {
    name: body.name.trim(), email: body.email.trim(), phone: body.phone.trim(),
    company: (body.company ?? '').trim(), message: body.message.trim(),
    services: body.services, pageUrl: body.pageUrl,
  };
  const enquiry: FounderEnquiry = {
    ...fields, campaign: new URL(fields.pageUrl).searchParams.get('utm_campaign') || '',
    source: 'website', formVersion: 2, submissionId: id, _gotcha: body._gotcha ?? '',
  };
  const hash = createHash('sha256').update(JSON.stringify(enquiry)).digest('hex');
  const dir = process.env.CONTACT_DELIVERY_DIR || '.contact-delivery';
  const base = join(dir, id);
  const lock = base + '.lock';
  const file = base + '.json';
  const pending = base + '.pending.json';
  if (busy.has(id)) return failure(409);
  busy.add(id);
  let locked = false;
  try {
    try {
      await mkdir(dir, { recursive: true, mode: 0o700 });
      const handle = await open(lock, 'wx', 0o600);
      locked = true;
      await handle.close();
    } catch (err: any) {
      if (err.code === 'EEXIST') return failure(409);
      console.warn('[contact] Persistent tracking unavailable', id);
    }

    let receipt = fallback.get(id);
    if (locked) {
      try {
        const saved: Receipt = JSON.parse(await readFile(file, 'utf8'));
        if (saved.hash !== hash) return failure(409);
        receipt = { hash, email: saved.email || !!receipt?.email, crm: saved.crm || !!receipt?.crm };
      } catch (err: any) {
        if (err.code !== 'ENOENT') throw err;
      }
    }
    if (receipt && receipt.hash !== hash) return failure(409);
    receipt ??= { hash, email: false, crm: false };
    const state = receipt;

    // Serialize atomic checkpoints so each channel can record success immediately.
    let writes = Promise.resolve();
    function checkpoint() {
      if (!locked) return;
      writes = writes.then(async () => {
        await writeFile(file + '.tmp', JSON.stringify(state), { mode: 0o600 });
        await rename(file + '.tmp', file);
        fallback.delete(id);
      }).catch(() => {
        fallback.set(id, state);
        console.warn('[contact] Receipt write failed', id);
      });
      return writes;
    }

    if (locked && (!state.email || !state.crm)) {
      await writeFile(pending, JSON.stringify({ formType: 'contact', ...enquiry }), { mode: 0o600, flag: 'wx' })
        .catch((err) => {
          if (err.code !== 'EEXIST') console.warn('[contact] Retry payload unavailable', id);
        });
      await checkpoint();
    }
    if (!locked) fallback.set(id, state);
    if (fallback.size > 1000) fallback.delete(fallback.keys().next().value);

    async function email() {
      if (state.email) return;
      const result = await sendFormEmail({
        ...fields, formType: 'contact', ip: ip === 'unknown' ? undefined : ip,
        submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      });
      if (!result.success || result.isTest) throw new Error('Email unconfirmed');
      state.email = true;
      await checkpoint();
    }
    async function crm() {
      if (state.crm) return;
      await forwardEnquiryToFounderCRM(enquiry);
      state.crm = true;
      await checkpoint();
    }
    await Promise.allSettled([email(), crm()]);
    if (state.email && state.crm) {
      if (locked) await unlink(pending).catch((err) => {
        if (err.code !== 'ENOENT') console.warn('[contact] Pending file cleanup failed', id);
      });
    } else {
      console.warn('[contact] Retry needed', id, { email: state.email, crm: state.crm });
    }
    if (!state.email && !state.crm) return failure(502);
    return Response.json({
      success: true,
      delivery: { email: state.email ? 'sent' : 'unconfirmed', crm: state.crm ? 'received' : 'unconfirmed' },
    });
  } catch {
    console.error('[contact] Tracking failed', id);
    return failure(503);
  } finally {
    if (locked) await unlink(lock).catch(() => console.warn('[contact] Lock cleanup failed', id));
    busy.delete(id);
  }
}
