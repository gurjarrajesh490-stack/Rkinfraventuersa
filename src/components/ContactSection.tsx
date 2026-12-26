import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Loader2, Mail, Phone } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { WhatsAppIcon } from './WhatsAppIcon';

type CopiedField = 'email' | 'phone' | 'address' | 'message' | null;

interface ContactSectionProps {
  initialTopic?: string;
  focusFormToken?: number;
}

export function ContactSection({
  initialTopic = 'General Inquiry',
  focusFormToken = 0,
}: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [copied, setCopied] = useState<CopiedField>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedPlainText, setPreparedPlainText] = useState<string | null>(null);

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (focusFormToken <= 0) return;
    const timer = window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [focusFormToken]);

  async function handleCopy(value: string, field: 'email' | 'phone' | 'address' | 'message') {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopied(null);
    }
  }

  function buildPlainText(
    senderName: string,
    senderEmail: string,
    senderPhone: string,
    selectedTopic: string,
    bodyText: string
  ) {
    const phoneValue = senderPhone || 'Not provided';
    return [
      `Full Name: ${senderName}`,
      `Email Address: ${senderEmail}`,
      `Contact Number: ${phoneValue}`,
      `Subject Category: ${selectedTopic}`,
      '',
      'Message:',
      bodyText,
    ].join('\n');
  }

  function buildMailtoUrl(
    senderName: string,
    senderEmail: string,
    selectedTopic: string,
    plainTextBody: string
  ) {
    const subject = encodeURIComponent(`[${selectedTopic}] Inquiry from ${senderName}`);
    const body = encodeURIComponent(plainTextBody);
    return `mailto:${ORGANIZATION.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    setSuccessMessage(null);
    setPreparedMailto(null);
    setPreparedPlainText(null);

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const phonePattern = /^[0-9+\-\s()]{6,25}$/;
    if (trimmedPhone && !phonePattern.test(trimmedPhone)) {
      setError('Please enter a valid contact number (digits, spaces, +, -, or parentheses only).');
      return;
    }

    const plainText = buildPlainText(
      trimmedName,
      trimmedEmail,
      trimmedPhone,
      topic,
      trimmedMessage
    );
    const mailtoUrl = buildMailtoUrl(trimmedName, trimmedEmail, topic, plainText);

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          topic,
          message: trimmedMessage,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        id?: string;
        error?: string;
      };

      if (response.ok && payload.ok && payload.delivered) {
        const refPart = payload.id ? ` (Ref: ${payload.id.slice(0, 8).toUpperCase()})` : '';
        setSuccessMessage(
          `Your message has been sent directly to ${ORGANIZATION.email}${refPart}. We will respond shortly.`
        );
        setName('');
        setEmail('');
        setPhone('');
        setTopic('General Inquiry');
        setMessage('');
        setWebsite('');
        return;
      }

      setPreparedPlainText(plainText);
      setPreparedMailto(mailtoUrl);
      setError(
        payload.error ||
          'We could not send your message directly right now. Use Open Email App below to send it immediately.'
      );
    } catch {
      setPreparedPlainText(plainText);
      setPreparedMailto(mailtoUrl);
      setError(
        'Could not reach the server right now. Use Open Email App below to send your message directly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="contact" className="bg-white">
      <div className="bg-[#F5F7FA] border-b border-[#DCE3EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide">
            Contact &amp; Compliance
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F33]">
            Official Contact Details
          </h1>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#334155] max-w-2xl">
            For Google Play support, privacy requests, custom app inquiries, or business
            verification, reach {ORGANIZATION.name} directly using the channels below.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#DCE3EC] rounded-md p-6">
                <h3 className="text-xs font-semibold text-[#58677A] mb-1">
                  Official Contact Email
                </h3>
                <p className="text-base font-semibold text-[#0B1F33] break-all">
                  <a
                    href={`mailto:${ORGANIZATION.email}`}
                    className="hover:text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9]"
                  >
                    {ORGANIZATION.email}
                  </a>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${ORGANIZATION.email}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(ORGANIZATION.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F33] bg-white border border-[#DCE3EC] hover:bg-[#F5F7FA] rounded-md transition-colors cursor-pointer"
                  >
                    {copied === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0F2D4A]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#58677A]" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#DCE3EC] rounded-md p-6">
                <h3 className="text-xs font-semibold text-[#58677A] mb-1">
                  Official Contact Number
                </h3>
                <p className="text-base font-semibold text-[#0B1F33] tabular-nums">
                  <a
                    href={ORGANIZATION.phoneHref}
                    className="hover:text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9]"
                  >
                    {ORGANIZATION.phone}
                  </a>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={ORGANIZATION.phoneHref}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Call Now
                  </a>
                  <a
                    href={ORGANIZATION.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#DCE3EC] bg-white hover:bg-[#F5F7FA] transition-colors shrink-0"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(ORGANIZATION.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F33] bg-white border border-[#DCE3EC] hover:bg-[#F5F7FA] rounded-md transition-colors cursor-pointer"
                  >
                    {copied === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0F2D4A]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#58677A]" aria-hidden="true" />
                        Copy Number
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#DCE3EC] rounded-md p-6">
                <h3 className="text-xs font-semibold text-[#58677A] mb-1">
                  Registered / Business Address
                </h3>
                <address className="not-italic text-[15px] leading-relaxed text-[#0B1F33]">
                  <span className="font-semibold block">{ORGANIZATION.name}</span>
                  <span className="block text-sm text-[#334155] mt-1">
                    Representative / Member: {ORGANIZATION.representative}
                  </span>
                  <span className="block text-sm text-[#334155] mt-1 tabular-nums">
                    {ORGANIZATION.address}
                  </span>
                </address>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${ORGANIZATION.name}, Attn: ${ORGANIZATION.representative}, ${ORGANIZATION.address}`,
                      'address'
                    )
                  }
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F33] bg-white border border-[#DCE3EC] hover:bg-[#F5F7FA] rounded-md transition-colors cursor-pointer"
                >
                  {copied === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F2D4A]" aria-hidden="true" />
                      Address Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#58677A]" aria-hidden="true" />
                      Copy Full Address
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-[#DCE3EC] pt-4 text-xs leading-relaxed text-[#58677A]">
                <p className="font-semibold text-[#0B1F33]">Official Domain</p>
                <p className="mt-1 font-mono text-[#0F2D4A]">{ORGANIZATION.domain}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                ref={formRef}
                id="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#DCE3EC] rounded-md p-6 sm:p-8 scroll-mt-24"
              >
                <h3 className="text-lg font-semibold text-[#0B1F33]">
                  Send a Support or Verification Message
                </h3>
                <p className="mt-1.5 text-sm text-[#58677A]">
                  Submit your inquiry directly to {ORGANIZATION.email}.
                </p>

                {/* Visually hidden honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0B1F33] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F33] bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F2D4A] focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0B1F33] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={180}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F33] bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F2D4A] focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]/15"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0B1F33] mb-1.5"
                    >
                      Contact Number <span className="font-normal text-[#58677A]">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={25}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F33] bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F2D4A] focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]/15 tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#0B1F33] mb-1.5"
                    >
                      Subject Category
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1F33] bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F2D4A] focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]/15"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Custom App Development">Custom App Development</option>
                      <option value="Web Development">Web Development</option>
                      <option value="E-Commerce & Online Store">E-Commerce &amp; Online Store</option>
                      <option value="ERP / Billing & Business Software">ERP / Billing &amp; Business Software</option>
                      <option value="UI/UX Design & Consultation">UI/UX Design &amp; Consultation</option>
                      <option value="App Support">App Support</option>
                      <option value="Maintenance & Technical Support">Maintenance &amp; Technical Support</option>
                      <option value="Privacy / GDPR Request">Privacy / GDPR Request</option>
                      <option value="Organization Verification">Organization Verification</option>
                      <option value="AdMob / Advertising Inquiry">AdMob / Advertising Inquiry</option>
                      <option value="Partnership & Business Inquiry">Partnership &amp; Business Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0B1F33] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your inquiry clearly..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B1F33] bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F2D4A] focus:outline-none focus:ring-2 focus:ring-[#0F2D4A]/15 resize-y"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mt-4 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-md px-4 py-3 space-y-3"
                  >
                    <p>{error}</p>
                    {(preparedMailto || preparedPlainText) && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        {preparedMailto && (
                          <a
                            href={preparedMailto}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors whitespace-nowrap"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            Open Email App
                          </a>
                        )}
                        {preparedPlainText && (
                          <button
                            type="button"
                            onClick={() => handleCopy(preparedPlainText, 'message')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F33] bg-white border border-[#DCE3EC] hover:bg-[#F5F7FA] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {copied === 'message' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#0F2D4A]" aria-hidden="true" />
                                Message Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#58677A]" aria-hidden="true" />
                                Copy Message
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {successMessage && (
                  <div
                    role="status"
                    className="mt-4 text-xs font-medium text-[#0F2D4A] bg-[#F0F4F8] border border-[#B9C8D9] rounded-md px-4 py-3 flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{successMessage}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#58677A]">
                    Inquiries are delivered directly to {ORGANIZATION.email}.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] disabled:opacity-65 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
