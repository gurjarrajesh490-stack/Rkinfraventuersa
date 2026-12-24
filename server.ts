import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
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

interface RateEntry {
  count: number;
  resetAt: number;
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  submittedAt: string;
}

interface ResendResponse {
  id?: string;
  name?: string;
  message?: string;
  statusCode?: number;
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

let writeQueue: Promise<void> = Promise.resolve();

function saveInquiry(inquiry: StoredInquiry): Promise<void> {
  const task = writeQueue.then(async () => {
    await fsp.mkdir(DATA_DIR, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fsp.readFile(INQUIRIES_FILE, 'utf8');
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as StoredInquiry[];
      }
    } catch {
      existing = [];
    }

    existing.push(inquiry);

    const tempFile = `${INQUIRIES_FILE}.${crypto.randomUUID()}.tmp`;
    await fsp.writeFile(tempFile, JSON.stringify(existing, null, 2), 'utf8');
    await fsp.rename(tempFile, INQUIRIES_FILE);
  });

  writeQueue = task.catch(() => {
    // Keep the queue alive for subsequent submissions even if one write fails.
  });

  return task;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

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

    const inquiry: StoredInquiry = {
      id: crypto.randomUUID(),
      name: stripLineBreaks(rawName),
      email: stripLineBreaks(rawEmail),
      phone: stripLineBreaks(rawPhone) || 'Not provided',
      topic: ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'General Inquiry',
      message: rawMessage,
      submittedAt: new Date().toISOString(),
    };

    let savedLocally = false;
    try {
      await saveInquiry(inquiry);
      savedLocally = true;
    } catch {
      savedLocally = false;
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
        saved: savedLocally,
        id: inquiry.id,
        error:
          'Direct email delivery is not configured yet. Add RESEND_API_KEY in Settings → Secrets, or tap Open Email App below to send immediately.',
      });
      return;
    }

    const subject = `[${inquiry.topic}] Website Inquiry from ${inquiry.name}`;
    const textBody = [
      'New inquiry submitted via rkinfraventures.in',
      '',
      `Full Name: ${inquiry.name}`,
      `Email Address: ${inquiry.email}`,
      `Contact Number: ${inquiry.phone}`,
      `Subject Category: ${inquiry.topic}`,
      `Reference ID: ${inquiry.id.slice(0, 8).toUpperCase()}`,
      '',
      'Message:',
      inquiry.message,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0B1F33; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 12px; color: #0F2D4A; font-size: 18px;">New Website Inquiry</h2>
        <p style="margin: 0 0 6px;"><strong>Full Name:</strong> ${escapeHtml(inquiry.name)}</p>
        <p style="margin: 0 0 6px;"><strong>Email Address:</strong> ${escapeHtml(inquiry.email)}</p>
        <p style="margin: 0 0 6px;"><strong>Contact Number:</strong> ${escapeHtml(inquiry.phone)}</p>
        <p style="margin: 0 0 6px;"><strong>Subject Category:</strong> ${escapeHtml(inquiry.topic)}</p>
        <p style="margin: 0 0 16px;"><strong>Reference ID:</strong> ${escapeHtml(inquiry.id.slice(0, 8).toUpperCase())}</p>
        <div style="padding: 14px; background: #F5F7FA; border: 1px solid #DCE3EC; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(inquiry.message)}</div>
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
          reply_to: inquiry.email,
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
          saved: savedLocally,
          id: inquiry.id,
          emailId: responseData.id,
          submittedAt: inquiry.submittedAt,
        });
        return;
      }

      const status = apiResponse.status;
      const errorName = typeof responseData.name === 'string' ? responseData.name : 'resend_error';
      const rawErrorMessage =
        typeof responseData.message === 'string' ? responseData.message : '';
      const safeErrorMessage = rawErrorMessage.includes(apiKey)
        ? 'Upstream email service rejected the request.'
        : rawErrorMessage;

      console.log(
        '[contact-resend] delivery-fallback',
        JSON.stringify({
          status,
          name: errorName,
          message: safeErrorMessage || 'unknown_error',
          from: fromEmail,
          to: toEmail,
        })
      );

      let userMessage =
        'Unable to send email right now. Use Open Email App below to send directly.';
      if (status === 401) {
        userMessage =
          'Email service authentication failed (401). Please check RESEND_API_KEY in Settings → Secrets.';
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

      res.status(502).json({
        ok: false,
        saved: savedLocally,
        id: inquiry.id,
        code: errorName,
        error: userMessage,
      });
    } catch (err) {
      const fetchErr = err as { name?: string; code?: string };
      const errCode =
        fetchErr?.name === 'TimeoutError' ? 'ETIMEDOUT' : fetchErr?.code || 'NETWORK_ERROR';

      console.log(
        '[contact-resend] network-fallback',
        JSON.stringify({
          code: errCode,
        })
      );

      res.status(502).json({
        ok: false,
        saved: savedLocally,
        id: inquiry.id,
        code: errCode,
        error:
          'Could not reach the email delivery service right now. Use Open Email App below to send directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ ok: false, error: 'Not found' });
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
