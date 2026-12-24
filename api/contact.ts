import crypto from 'node:crypto';

const DEFAULT_CONTACT_EMAIL = 'support@rkinfraventures.in';
const DEFAULT_RESEND_FROM = 'support@rkinfraventures.in';
const RESEND_API_URL = 'https://api.resend.com/emails';

const ALLOWED_TOPICS = new Set<string>([
  'General Inquiry',
  'Custom App Development',
  'Web Development',
  'E-Commerce & Online Store',
  'ERP / Billing & Business Software',
  'UI/UX Design & Consultation',
  'App Support',
  'Maintenance & Technical Support',
  'Privacy / GDPR Request',
  'Organization Verification',
  'AdMob / Advertising Inquiry',
  'Partnership & Business Inquiry',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{6,25}$/;

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelLikeResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelLikeResponse;
  json: (payload: unknown) => void;
}

interface RateEntry {
  count: number;
  resetAt: number;
}

interface ResendResponse {
  id?: string;
  name?: string;
  message?: string;
}

const rateLimitStore = new Map<string, RateEntry>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function getClientIp(req: VercelLikeRequest): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanEnvValue(value: string | undefined): string {
  const trimmed = (value || '').trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function parseBody(rawBody: unknown): Record<string, unknown> {
  if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    return rawBody as Record<string, unknown>;
  }
  if (typeof rawBody === 'string' && rawBody.trim()) {
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return {};
    }
  }
  return {};
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  if (isRateLimited(getClientIp(req))) {
    res.status(429).json({
      ok: false,
      error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const body = parseBody(req.body);

  // Honeypot field: silently acknowledge automated spam submissions.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, delivered: true });
    return;
  }

  const rawName = typeof body.name === 'string' ? body.name.trim() : '';
  const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
  const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const rawTopic = typeof body.topic === 'string' ? body.topic.trim() : 'General Inquiry';
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

  if (!rawName || !rawEmail || !rawMessage) {
    res.status(400).json({
      ok: false,
      error: 'Please fill in your name, email address, and message.',
    });
    return;
  }

  if (
    rawName.length > 120 ||
    rawEmail.length > 180 ||
    rawPhone.length > 25 ||
    rawMessage.length > 4000
  ) {
    res.status(400).json({
      ok: false,
      error: 'One or more fields exceed the allowed character length.',
    });
    return;
  }

  if (!EMAIL_PATTERN.test(rawEmail)) {
    res.status(400).json({
      ok: false,
      error: 'Please provide a valid email address.',
    });
    return;
  }

  if (rawPhone && !PHONE_PATTERN.test(rawPhone)) {
    res.status(400).json({
      ok: false,
      error: 'Please provide a valid contact number.',
    });
    return;
  }

  const apiKey = cleanEnvValue(process.env.RESEND_API_KEY);
  const fromEmail =
    stripLineBreaks(cleanEnvValue(process.env.RESEND_FROM)) || DEFAULT_RESEND_FROM;
  const toEmail =
    stripLineBreaks(cleanEnvValue(process.env.CONTACT_TO_EMAIL)) || DEFAULT_CONTACT_EMAIL;

  if (!apiKey) {
    res.status(503).json({
      ok: false,
      configured: false,
      error:
        'Direct email delivery is not configured yet. Add RESEND_API_KEY in Vercel Environment Variables, or tap Open Email App below to send immediately.',
    });
    return;
  }

  const id = crypto.randomUUID();
  const refId = id.slice(0, 8).toUpperCase();
  const safeName = stripLineBreaks(rawName);
  const safeEmail = stripLineBreaks(rawEmail);
  const safePhone = stripLineBreaks(rawPhone) || 'Not provided';
  const safeTopic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'General Inquiry';
  const submittedAt = new Date().toISOString();

  const subject = `[${safeTopic}] Website Inquiry from ${safeName}`;
  const textBody = [
    'New inquiry submitted via rkinfraventures.in',
    '',
    `Full Name: ${safeName}`,
    `Email Address: ${safeEmail}`,
    `Contact Number: ${safePhone}`,
    `Subject Category: ${safeTopic}`,
    `Reference ID: ${refId}`,
    '',
    'Message:',
    rawMessage,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0B1F33; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #0F2D4A; font-size: 18px;">New Website Inquiry</h2>
      <p style="margin: 0 0 6px;"><strong>Full Name:</strong> ${escapeHtml(safeName)}</p>
      <p style="margin: 0 0 6px;"><strong>Email Address:</strong> ${escapeHtml(safeEmail)}</p>
      <p style="margin: 0 0 6px;"><strong>Contact Number:</strong> ${escapeHtml(safePhone)}</p>
      <p style="margin: 0 0 6px;"><strong>Subject Category:</strong> ${escapeHtml(safeTopic)}</p>
      <p style="margin: 0 0 16px;"><strong>Reference ID:</strong> ${escapeHtml(refId)}</p>
      <div style="padding: 14px; background: #F5F7FA; border: 1px solid #DCE3EC; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(rawMessage)}</div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #58677A;">Sent from RK INFRA &amp; VENTURES website contact form.</p>
    </div>
  `;

  try {
    const apiResponse = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: safeEmail,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(10000),
    });

    const responseData = (await apiResponse.json().catch(() => ({}))) as ResendResponse;

    if (apiResponse.ok) {
      res.status(200).json({
        ok: true,
        delivered: true,
        id,
        emailId: responseData.id,
        submittedAt,
      });
      return;
    }

    const status = apiResponse.status;
    const errorName = typeof responseData.name === 'string' ? responseData.name : 'resend_error';
    const rawErrorMessage = typeof responseData.message === 'string' ? responseData.message : '';
    const safeErrorMessage = rawErrorMessage.includes(apiKey)
      ? 'Upstream email service rejected the request.'
      : rawErrorMessage;

    let userMessage = 'Unable to send email right now. Use Open Email App below to send directly.';
    if (status === 401) {
      userMessage =
        'Email service authentication failed (401). Please check RESEND_API_KEY in Vercel Environment Variables.';
    } else if (status === 403) {
      userMessage =
        safeErrorMessage ||
        'Resend rejected the sender domain or recipient (403). Verify rkinfraventures.in in Resend or set RESEND_FROM to a verified sender.';
    } else if (status === 422) {
      userMessage =
        safeErrorMessage || 'Resend rejected the email format (422). Check RESEND_FROM and recipient email.';
    } else if (status === 429) {
      userMessage =
        'Email sending limit reached (429). Please wait a moment or use Open Email App below.';
    } else if (safeErrorMessage) {
      userMessage = `Unable to send email (${status}): ${safeErrorMessage}`;
    }

    res.status(502).json({
      ok: false,
      id,
      code: errorName,
      error: userMessage,
    });
  } catch {
    res.status(502).json({
      ok: false,
      id,
      error:
        'Could not reach the email delivery service right now. Use Open Email App below to send directly.',
    });
  }
}
