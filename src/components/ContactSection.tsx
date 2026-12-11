import { FormEvent, RefObject, useEffect, useState } from 'react';
import { INQUIRY_OPTIONS, OXIXO_CONTACT } from '../data/content';
import {
  LeadFormErrors,
  LeadFormValues,
  SavedInquiry,
  buildWhatsAppUrl,
  hasFormErrors,
  validateLeadForm,
} from '../utils/marketing';

const STORAGE_KEY = 'oxixo_recent_inquiries';

interface ContactSectionProps {
  selectedInterest: string;
  onInterestChange: (interest: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface SubmissionReceipt {
  inquiry: SavedInquiry;
  deliveredVia: 'email' | 'mailto-fallback';
  mailtoUrl: string;
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  selectedInterest,
  onInterestChange,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    loadSavedInquiries()
  );

  const currentValues: LeadFormValues = {
    name,
    businessName,
    phone,
    interest: selectedInterest,
    goal,
  };

  useEffect(() => {
    if (hasSubmittedAttempt) {
      setErrors(validateLeadForm(currentValues));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, businessName, phone, selectedInterest]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmittedAttempt(true);
    setSubmitError(null);

    const validationErrors = validateLeadForm(currentValues);
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          businessName: businessName.trim(),
          phone: phone.trim(),
          interest: selectedInterest,
          goal: goal.trim(),
          companyWebsite,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: LeadFormErrors;
        deliveredVia?: 'email' | 'mailto-fallback';
        inquiry?: SavedInquiry;
        mailtoUrl?: string;
      };

      if (!response.ok || !payload.ok || !payload.inquiry) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error ||
            'Could not send your enquiry right now. Please message us on WhatsApp or email marketersinanvk@gmail.com.'
        );
        return;
      }

      const confirmedInquiry = payload.inquiry;
      const nextList = [confirmedInquiry, ...savedInquiries].slice(0, 5);
      setSavedInquiries(nextList);
      setReceipt({
        inquiry: confirmedInquiry,
        deliveredVia: payload.deliveredVia === 'email' ? 'email' : 'mailto-fallback',
        mailtoUrl:
          payload.mailtoUrl ||
          `mailto:${OXIXO_CONTACT.email}?subject=${encodeURIComponent(
            `New OXIXO Enquiry (${confirmedInquiry.id})`
          )}`,
      });

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
      } catch {
        // Ignore storage quota errors in restricted browsing contexts.
      }

      setName('');
      setBusinessName('');
      setPhone('');
      setGoal('');
      setCompanyWebsite('');
      setHasSubmittedAttempt(false);
      setErrors({});
    } catch {
      setSubmitError(
        'Network error while submitting your enquiry. Please try again or email marketersinanvk@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    receipt?.inquiry ?? currentValues,
    OXIXO_CONTACT.whatsappDigits
  );

  return (
    <section
      id="contact"
      className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#14532D]">Contact</p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#18181B] [text-wrap:balance] sm:text-4xl lg:text-[2.65rem]">
              Tell us about your business
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#52525B]">
              Share a few details and we will get back within one working day with a plain, practical audit of where your next leads should come from.
            </p>

            <p className="mt-8 border-t border-[#E4E4E7] pt-6 text-sm leading-[1.8] text-[#52525B]">
              Prefer WhatsApp?{' '}
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 transition-colors hover:decoration-[#14532D]"
              >
                Message us directly at {OXIXO_CONTACT.whatsappDisplayPlaceholder}
              </a>{' '}
              or email{' '}
              <a
                href={`mailto:${OXIXO_CONTACT.email}`}
                className="font-medium text-[#18181B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:decoration-[#14532D]"
              >
                {OXIXO_CONTACT.email}
              </a>
              .
            </p>

            <p className="mt-4 text-xs text-[#52525B]">
              Based in {OXIXO_CONTACT.location} · {OXIXO_CONTACT.serviceArea}
            </p>
          </div>

          {/* Right crisp paper form box */}
          <div className="border border-[#E4E4E7] bg-white p-6 sm:p-9 lg:col-span-7">
            {receipt ? (
              <div
                data-testid="inquiry-confirmation"
                role="status"
                aria-live="polite"
                className="space-y-6"
              >
                <div>
                  <p className="text-xs font-semibold text-[#14532D] tabular-nums">
                    Reference {receipt.inquiry.id}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-[-0.02em] text-[#18181B]">
                    {receipt.deliveredVia === 'email'
                      ? 'Enquiry sent to OXIXO'
                      : 'Audit request prepared'}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.7] text-[#52525B]">
                    {receipt.deliveredVia === 'email' ? (
                      <>
                        Thank you, {receipt.inquiry.name}. Your enquiry for{' '}
                        <span className="font-medium text-[#18181B]">
                          {receipt.inquiry.businessName}
                        </span>{' '}
                        has been emailed directly to{' '}
                        <span className="font-medium text-[#18181B]">
                          {OXIXO_CONTACT.email}
                        </span>
                        . We will follow up on{' '}
                        <span className="font-medium tabular-nums text-[#18181B]">
                          {receipt.inquiry.phone}
                        </span>
                        .
                      </>
                    ) : (
                      <>
                        Thank you, {receipt.inquiry.name}. Your details for{' '}
                        <span className="font-medium text-[#18181B]">
                          {receipt.inquiry.businessName}
                        </span>{' '}
                        are ready — tap below to send directly to{' '}
                        <span className="font-medium text-[#18181B]">
                          {OXIXO_CONTACT.email}
                        </span>{' '}
                        or message us on WhatsApp.
                      </>
                    )}
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-y border-[#E4E4E7] py-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[#52525B]">Help needed</dt>
                    <dd className="mt-1 font-medium text-[#18181B]">
                      {receipt.inquiry.interest}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52525B]">Submitted</dt>
                    <dd className="mt-1 font-medium text-[#18181B]">
                      {receipt.inquiry.submittedAt}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  {receipt.deliveredVia !== 'email' && (
                    <a
                      href={receipt.mailtoUrl}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-[2px] bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] whitespace-nowrap transition-colors duration-150 hover:bg-[#0F3F22]"
                    >
                      Send via email app →
                    </a>
                  )}
                  <a
                    href={buildWhatsAppUrl(receipt.inquiry, OXIXO_CONTACT.whatsappDigits)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[46px] items-center justify-center rounded-[2px] px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                      receipt.deliveredVia === 'email'
                        ? 'bg-[#14532D] text-[#FAF9F6] hover:bg-[#0F3F22]'
                        : 'border border-[#18181B] bg-white text-[#18181B] hover:bg-[#18181B] hover:text-[#FAF9F6]'
                    }`}
                  >
                    Send summary on WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[2px] border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-medium text-[#18181B] whitespace-nowrap transition-colors duration-150 hover:border-[#18181B]"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden spam honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="lead-company-website">Company website</label>
                  <input
                    id="lead-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
                  >
                    {submitError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Nair"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'lead-name-error' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded-[2px] border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:bg-white focus:outline-2 focus:outline-offset-0 ${
                        errors.name
                          ? 'border-[#B91C1C] focus:outline-[#B91C1C]'
                          : 'border-[#D4D4D8] focus:border-[#14532D] focus:outline-[#14532D]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="lead-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-business"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Business Name &amp; City
                    </label>
                    <input
                      id="lead-business"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Malabar Roast, Kochi"
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={
                        errors.businessName ? 'lead-business-error' : undefined
                      }
                      className={`mt-1.5 block min-h-[46px] w-full rounded-[2px] border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:bg-white focus:outline-2 focus:outline-offset-0 ${
                        errors.businessName
                          ? 'border-[#B91C1C] focus:outline-[#B91C1C]'
                          : 'border-[#D4D4D8] focus:border-[#14532D] focus:outline-[#14532D]'
                      }`}
                    />
                    {errors.businessName && (
                      <p
                        id="lead-business-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98470 12345"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded-[2px] border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:bg-white focus:outline-2 focus:outline-offset-0 ${
                        errors.phone
                          ? 'border-[#B91C1C] focus:outline-[#B91C1C]'
                          : 'border-[#D4D4D8] focus:border-[#14532D] focus:outline-[#14532D]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="lead-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-interest"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      What do you need help with?
                    </label>
                    <select
                      id="lead-interest"
                      name="interest"
                      value={selectedInterest}
                      onChange={(e) => onInterestChange(e.target.value)}
                      aria-invalid={Boolean(errors.interest)}
                      aria-describedby={
                        errors.interest ? 'lead-interest-error' : undefined
                      }
                      className="mt-1.5 block min-h-[46px] w-full rounded-[2px] border border-[#D4D4D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] focus:border-[#14532D] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#14532D]"
                    >
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.interest && (
                      <p
                        id="lead-interest-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        {errors.interest}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-goal"
                    className="block text-sm font-medium text-[#18181B]"
                  >
                    Website, Instagram handle, or brief note{' '}
                    <span className="font-normal text-[#52525B]">(optional)</span>
                  </label>
                  <textarea
                    id="lead-goal"
                    name="goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="Tell us briefly what you sell and what kind of monthly leads you are looking for"
                    className="mt-1.5 block w-full rounded-[2px] border border-[#D4D4D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#14532D] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#14532D]"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[2px] bg-[#14532D] px-6 py-3 text-sm font-medium text-[#FAF9F6] whitespace-nowrap transition-colors duration-150 hover:bg-[#0F3F22] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:text-base"
                  >
                    {isSubmitting ? 'Sending request...' : 'Request free audit'}
                  </button>
                </div>
              </form>
            )}

            {savedInquiries.length > 0 && (
              <div
                data-testid="recent-inquiries"
                className="mt-6 border-t border-[#E4E4E7] pt-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#18181B]">
                    Recent request{savedInquiries.length > 1 ? 's' : ''} ({savedInquiries.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedInquiries([]);
                      setReceipt(null);
                      try {
                        window.localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Ignore storage errors.
                      }
                    }}
                    className="cursor-pointer text-xs text-[#52525B] underline underline-offset-2 hover:text-[#18181B]"
                  >
                    Clear history
                  </button>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {savedInquiries.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B]"
                    >
                      <span>
                        <span className="font-medium tabular-nums text-[#18181B]">
                          {item.id}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA]">
                          ·
                        </span>
                        <span>{item.businessName}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA]">
                          ·
                        </span>
                        <span>{item.interest}</span>
                      </span>
                      <span className="text-[#71717A]">{item.submittedAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
