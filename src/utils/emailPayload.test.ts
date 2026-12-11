import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SlidingWindowRateLimiter,
  buildInquiryEmailContent,
  buildMailtoFallbackUrl,
  escapeHtml,
  parseAndValidateInquiryPayload,
  sanitizeHeaderLine,
} from './emailPayload';

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'test\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
  );
});

test('sanitizeHeaderLine removes CR/LF header injection sequences', () => {
  assert.equal(
    sanitizeHeaderLine('Cafe\r\nBcc: evil@example.com\nTest'),
    'Cafe Bcc: evil@example.com Test'
  );
});

test('parseAndValidateInquiryPayload validates, clamps, and rejects bad payloads', () => {
  const invalid = parseAndValidateInquiryPayload({
    name: 'A',
    businessName: '',
    phone: '12345',
    interest: '',
  });
  assert.equal(invalid.ok, false);

  const valid = parseAndValidateInquiryPayload(
    {
      name: '  Rohan Menon  ',
      businessName: 'Spice Route, Kochi',
      phone: '+91 98470 54321',
      interest: 'Growth Plan (₹9,999 / month)',
      goal: 'Need local leads & <b>SEO</b>',
    },
    1796917896859
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.id, 'OX-6859');
    assert.equal(valid.data.name, 'Rohan Menon');
    const email = buildInquiryEmailContent(valid.data);
    assert.ok(!email.subject.includes('\n'));
    assert.ok(email.html.includes('&lt;b&gt;SEO&lt;/b&gt;'));
    assert.ok(!email.html.includes('<b>SEO</b>'));

    const mailto = buildMailtoFallbackUrl('marketersinanvk@gmail.com', valid.data);
    assert.ok(mailto.startsWith('mailto:marketersinanvk%40gmail.com?subject='));
  }
});

test('SlidingWindowRateLimiter enforces request limit within window and resets after expiry', () => {
  const limiter = new SlidingWindowRateLimiter(2, 1000);
  assert.equal(limiter.allow('1.2.3.4', 100), true);
  assert.equal(limiter.allow('1.2.3.4', 200), true);
  assert.equal(limiter.allow('1.2.3.4', 300), false);
  assert.equal(limiter.allow('5.6.7.8', 300), true);
  assert.equal(limiter.allow('1.2.3.4', 1200), true);
});
