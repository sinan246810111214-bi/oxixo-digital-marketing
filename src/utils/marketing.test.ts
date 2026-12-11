import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateAgencySavings,
  calculatePlanPricing,
  formatINR,
  generateInquiryRef,
  hasFormErrors,
  normalizeIndianPhone,
  validateIndianPhone,
  validateLeadForm,
} from './marketing';

test('formatINR uses Indian numbering format', () => {
  assert.equal(formatINR(4999), '₹4,999');
  assert.equal(formatINR(14999), '₹14,999');
  assert.equal(formatINR(300012), '₹3,00,012');
  assert.equal(formatINR(-50), '₹0');
});

test('calculatePlanPricing returns base rate for monthly and 15% discount for quarterly', () => {
  const monthly = calculatePlanPricing(9999, 'monthly');
  assert.equal(monthly.monthlyEffective, 9999);
  assert.equal(monthly.billedTotal, 9999);
  assert.equal(monthly.savingsPerMonth, 0);

  const quarterly = calculatePlanPricing(9999, 'quarterly');
  assert.equal(quarterly.monthlyEffective, 8499);
  assert.equal(quarterly.billedTotal, 25497);
  assert.equal(quarterly.savingsPerMonth, 1500);

  const starterQuarterly = calculatePlanPricing(4999, 'quarterly');
  assert.equal(starterQuarterly.monthlyEffective, 4249);
});

test('calculateAgencySavings calculates monthly, annual, and percentage savings safely', () => {
  const savings = calculateAgencySavings(35000, 9999);
  assert.equal(savings.monthlySavings, 25001);
  assert.equal(savings.annualSavings, 300012);
  assert.equal(savings.savingsPercent, 71);

  const zeroFloor = calculateAgencySavings(5000, 14999);
  assert.equal(zeroFloor.monthlySavings, 0);
  assert.equal(zeroFloor.annualSavings, 0);
  assert.equal(zeroFloor.savingsPercent, 0);
});

test('normalizeIndianPhone and validateIndianPhone handle valid and invalid numbers', () => {
  assert.equal(normalizeIndianPhone('+91 98470 12345'), '9847012345');
  assert.equal(normalizeIndianPhone('098470-12345'), '9847012345');
  assert.equal(validateIndianPhone('9847012345'), true);
  assert.equal(validateIndianPhone('+91 62380 99887'), true);
  assert.equal(validateIndianPhone('12345'), false);
  assert.equal(validateIndianPhone('5123456789'), false);
  assert.equal(validateIndianPhone(''), false);
});

test('validateLeadForm enforces required inputs and phone validity', () => {
  const emptyErrors = validateLeadForm({
    name: '',
    businessName: ' ',
    phone: '',
    interest: '',
    goal: '',
  });
  assert.equal(hasFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.businessName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.interest);

  const badPhoneErrors = validateLeadForm({
    name: 'Ananya Nair',
    businessName: 'Malabar Roast',
    phone: '123456',
    interest: 'Growth Plan (₹9,999/mo)',
    goal: '',
  });
  assert.equal(hasFormErrors(badPhoneErrors), true);
  assert.ok(badPhoneErrors.phone);
  assert.equal(badPhoneErrors.name, undefined);

  const validErrors = validateLeadForm({
    name: 'Ananya Nair',
    businessName: 'Malabar Roast Coffee',
    phone: '+91 98470 12345',
    interest: 'Growth Plan (₹9,999/mo)',
    goal: 'Increase local Instagram orders',
  });
  assert.equal(hasFormErrors(validErrors), false);
});

test('generateInquiryRef returns deterministic OX-XXXX code', () => {
  assert.equal(generateInquiryRef(42), 'OX-0042');
  assert.equal(generateInquiryRef(1796917896859), 'OX-6859');
});

test('buildWhatsAppUrl encodes dynamic inquiry payload cleanly', () => {
  const url = buildWhatsAppUrl({
    name: 'Ananya Nair',
    businessName: 'Malabar Roast Coffee',
    phone: '+91 98470 12345',
    interest: 'Growth Plan (₹9,999/mo)',
  });
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.ok(decodeURIComponent(url).includes('Malabar Roast Coffee'));
  assert.ok(decodeURIComponent(url).includes('Growth Plan (₹9,999/mo)'));

  const targetedUrl = buildWhatsAppUrl({ interest: 'Starter Plan' }, '+91 98470 00000');
  assert.ok(targetedUrl.startsWith('https://wa.me/919847000000?text='));
});
