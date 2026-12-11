import {
  type LeadFormValues,
  generateInquiryRef,
  hasFormErrors,
  validateLeadForm,
} from './marketing.ts';

export interface SanitizedInquiry extends LeadFormValues {
  id: string;
  submittedAt: string;
}

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderLine(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function clampString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function parseAndValidateInquiryPayload(
  rawBody: unknown,
  nowMs: number = Date.now()
):
  | { ok: true; data: SanitizedInquiry }
  | { ok: false; error: string; fieldErrors?: Record<string, string> } {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const record = rawBody as Record<string, unknown>;

  const values: LeadFormValues = {
    name: clampString(record.name, 120),
    businessName: clampString(record.businessName, 160),
    phone: clampString(record.phone, 30),
    interest: clampString(record.interest, 120),
    goal: clampString(record.goal, 1000),
  };

  const errors = validateLeadForm(values);
  if (hasFormErrors(errors)) {
    const firstMessage =
      Object.values(errors).find((msg) => Boolean(msg)) ??
      'Please check the highlighted form fields.';
    return {
      ok: false,
      error: firstMessage,
      fieldErrors: errors as Record<string, string>,
    };
  }

  return {
    ok: true,
    data: {
      ...values,
      id: generateInquiryRef(nowMs),
      submittedAt: new Date(nowMs).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  };
}

export function buildInquiryEmailContent(inquiry: SanitizedInquiry): EmailContent {
  const safeSubjectBusiness = sanitizeHeaderLine(inquiry.businessName);
  const safeSubjectInterest = sanitizeHeaderLine(inquiry.interest);
  const subject = `New OXIXO Enquiry (${inquiry.id}) — ${safeSubjectBusiness} · ${safeSubjectInterest}`;

  const textLines = [
    `New enquiry submitted on the OXIXO website`,
    ``,
    `Reference: ${inquiry.id}`,
    `Submitted (IST): ${inquiry.submittedAt}`,
    `Name: ${inquiry.name}`,
    `Business & City: ${inquiry.businessName}`,
    `WhatsApp / Phone: ${inquiry.phone}`,
    `Help Needed: ${inquiry.interest}`,
    `Notes: ${inquiry.goal || '(Not provided)'}`,
  ];

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #18181B; max-width: 600px; line-height: 1.6;">
      <p style="font-size: 12px; color: #14532D; font-weight: 600; margin: 0 0 8px;">OXIXO · Reference ${escapeHtml(inquiry.id)}</p>
      <h2 style="font-size: 20px; margin: 0 0 16px; color: #18181B;">New business enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; border: 1px solid #E4E4E7;">
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #52525B; width: 36%;">Your Name</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(inquiry.name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #52525B;">Business &amp; City</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(inquiry.businessName)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #52525B;">WhatsApp Number</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(inquiry.phone)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #52525B;">Help Needed</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7;">${escapeHtml(inquiry.interest)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7; color: #52525B;">Brief Note</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #E4E4E7;">${escapeHtml(inquiry.goal || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 14px; color: #52525B;">Submitted (IST)</td>
          <td style="padding: 10px 14px; color: #52525B;">${escapeHtml(inquiry.submittedAt)}</td>
        </tr>
      </table>
    </div>
  `.trim();

  return {
    subject,
    text: textLines.join('\n'),
    html,
  };
}

export function buildMailtoFallbackUrl(
  recipientEmail: string,
  inquiry: SanitizedInquiry
): string {
  const content = buildInquiryEmailContent(inquiry);
  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
    content.subject
  )}&body=${encodeURIComponent(content.text)}`;
}

export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number
  ) {}

  allow(key: string, nowMs: number = Date.now()): boolean {
    const cutoff = nowMs - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    if (recent.length >= this.maxRequests) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(nowMs);
    this.hits.set(key, recent);
    return true;
  }
}
