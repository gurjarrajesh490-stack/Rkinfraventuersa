const DEFAULT_CONTACT_EMAIL = 'support@rkinfraventures.in';
const DEFAULT_RESEND_FROM = 'support@rkinfraventures.in';
const RESEND_API_URL = 'https://api.resend.com/emails';
const MAX_BODY_BYTES = 16 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;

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

interface CloudflareEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  CONTACT_TO_EMAIL?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: CloudflareEnv;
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

function jsonResponse(
  payload: unknown,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  return new Response(JSON.stringify(payload), { status, headers });
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, value] of rateLimitStore) {
      if (now > value.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }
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

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp && cfIp.trim()) {
    return cfIp.trim();
  }
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return 'unknown';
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

async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return null;
  }
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return null;
  }
  if (!rawText.trim()) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(rawText);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return {};
  } catch {
    return {};
  }
}

export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, {
      Allow: 'POST',
    });
  }

  if (isRateLimited(getClientIp(request))) {
    return jsonResponse(
      {
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      },
      429
    );
  }

  const body = await readJsonBody(request);
  if (body === null) {
    return jsonResponse(
      {
        ok: false,
        error: 'Request payload is too large.',
      },
      413
    );
  }

  // Honeypot field: silently acknowledge automated spam submissions.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: true, delivered: true }, 200);
  }

  const rawName = typeof body.name === 'string' ? body.name.trim() : '';
  const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
  const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const rawTopic = typeof body.topic === 'string' ? body.topic.trim() : 'General Inquiry';
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

  if (!rawName || !rawEmail || !rawMessage) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please fill in your name, email address, and message.',
      },
      400
    );
  }

  if (
    rawName.length > 120 ||
    rawEmail.length > 180 ||
    rawPhone.length > 25 ||
    rawMessage.length > 4000
  ) {
    return jsonResponse(
      {
        ok: false,
        error: 'One or more fields exceed the allowed character length.',
      },
      400
    );
  }

  if (!EMAIL_PATTERN.test(rawEmail)) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please provide a valid email address.',
      },
      400
    );
  }

  if (rawPhone && !PHONE_PATTERN.test(rawPhone)) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please provide a valid contact number.',
      },
      400
    );
  }

  const apiKey = cleanEnvValue(env.RESEND_API_KEY);
  const fromEmail = stripLineBreaks(cleanEnvValue(env.RESEND_FROM)) || DEFAULT_RESEND_FROM;
  const toEmail = stripLineBreaks(cleanEnvValue(env.CONTACT_TO_EMAIL)) || DEFAULT_CONTACT_EMAIL;

  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        configured: false,
        error:
          'Direct email delivery is not configured yet. Add RESEND_API_KEY in Cloudflare Pages Environment Variables, or tap Open Email App below to send immediately.',
      },
      503
    );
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

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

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
      signal: controller.signal,
    });

    const responseData = (await apiResponse.json().catch(() => ({}))) as ResendResponse;

    if (apiResponse.ok) {
      return jsonResponse(
        {
          ok: true,
          delivered: true,
          id,
          emailId: responseData.id,
          submittedAt,
        },
        200
      );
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
        'Email service authentication failed (401). Please check RESEND_API_KEY in Cloudflare Pages Environment Variables.';
    } else if (status === 403) {
      userMessage =
        safeErrorMessage ||
        'Resend rejected the sender domain or recipient (403). Verify rkinfraventures.in in Resend or set RESEND_FROM to a verified sender.';
    } else if (status === 422) {
      userMessage =
        safeErrorMessage ||
        'Resend rejected the email format (422). Check RESEND_FROM and recipient email.';
    } else if (status === 429) {
      userMessage =
        'Email sending limit reached (429). Please wait a moment or use Open Email App below.';
    } else if (safeErrorMessage) {
      userMessage = `Unable to send email (${status}): ${safeErrorMessage}`;
    }

    return jsonResponse(
      {
        ok: false,
        id,
        code: errorName,
        error: userMessage,
      },
      502
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        id,
        error:
          'Could not reach the email delivery service right now. Use Open Email App below to send directly.',
      },
      502
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
