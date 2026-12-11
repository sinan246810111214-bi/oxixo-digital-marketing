export type BillingCycle = 'monthly' | 'quarterly';

export interface LeadFormValues {
  name: string;
  businessName: string;
  phone: string;
  interest: string;
  goal: string;
}

export interface LeadFormErrors {
  name?: string;
  businessName?: string;
  phone?: string;
  interest?: string;
}

export interface SavedInquiry extends LeadFormValues {
  id: string;
  submittedAt: string;
}

export interface PlanPricingResult {
  monthlyEffective: number;
  billedTotal: number;
  savingsPerMonth: number;
  cycleLabel: string;
}

export interface AgencySavingsResult {
  monthlySavings: number;
  annualSavings: number;
  savingsPercent: number;
}

export const QUARTERLY_DISCOUNT_RATE = 0.15;

export function formatINR(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

export function calculatePlanPricing(
  baseMonthlyINR: number,
  cycle: BillingCycle
): PlanPricingResult {
  if (cycle === 'monthly') {
    return {
      monthlyEffective: baseMonthlyINR,
      billedTotal: baseMonthlyINR,
      savingsPerMonth: 0,
      cycleLabel: '/mo',
    };
  }

  const discounted = Math.round(baseMonthlyINR * (1 - QUARTERLY_DISCOUNT_RATE));
  return {
    monthlyEffective: discounted,
    billedTotal: discounted * 3,
    savingsPerMonth: baseMonthlyINR - discounted,
    cycleLabel: '/mo',
  };
}

export function calculateAgencySavings(
  traditionalMonthlyINR: number,
  oxixoMonthlyINR: number
): AgencySavingsResult {
  const monthlySavings = Math.max(0, Math.round(traditionalMonthlyINR - oxixoMonthlyINR));
  const annualSavings = monthlySavings * 12;
  const savingsPercent =
    traditionalMonthlyINR > 0
      ? Math.round((monthlySavings / traditionalMonthlyINR) * 100)
      : 0;

  return {
    monthlySavings,
    annualSavings,
    savingsPercent,
  };
}

export function normalizeIndianPhone(rawPhone: string): string {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function validateIndianPhone(rawPhone: string): boolean {
  const normalized = normalizeIndianPhone(rawPhone);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (values.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business name and city.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (!validateIndianPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g. +91 98470 12345).';
  }

  if (!values.interest.trim()) {
    errors.interest = 'Please choose a plan or service.';
  }

  return errors;
}

export function hasFormErrors(errors: LeadFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateInquiryRef(seedTimestamp: number = Date.now()): string {
  const suffix = String(seedTimestamp % 10000).padStart(4, '0');
  return `OX-${suffix}`;
}

export function buildWhatsAppUrl(
  params: {
    name?: string;
    businessName?: string;
    phone?: string;
    interest?: string;
    goal?: string;
  },
  agencyWhatsAppDigits: string = ''
): string {
  const lines: string[] = ['Hi OXIXO team,'];

  if (params.interest && params.interest.trim()) {
    lines.push(`I am interested in: ${params.interest.trim()}.`);
  } else {
    lines.push('I would like a free digital marketing growth audit for my business.');
  }

  if (params.name && params.name.trim()) {
    lines.push(`Name: ${params.name.trim()}`);
  }
  if (params.businessName && params.businessName.trim()) {
    lines.push(`Business: ${params.businessName.trim()}`);
  }
  if (params.phone && params.phone.trim()) {
    lines.push(`Phone: ${params.phone.trim()}`);
  }
  if (params.goal && params.goal.trim()) {
    lines.push(`Goal: ${params.goal.trim()}`);
  }

  const encodedText = encodeURIComponent(lines.join('\n'));
  const cleanDigits = agencyWhatsAppDigits.replace(/\D/g, '');
  if (cleanDigits) {
    return `https://wa.me/${cleanDigits}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}
