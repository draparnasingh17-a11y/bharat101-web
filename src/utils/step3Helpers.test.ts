import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FAQ_ITEMS,
  PREPARATION_CHECKLIST,
  filterFaqs,
  isLiveExternalUrl,
  isPlaceholderFormUrl,
} from './step3Helpers';

test('Step 3 data preserves exact 6 preparation checklist parts and 18 V2 FAQs', () => {
  assert.equal(PREPARATION_CHECKLIST.length, 6);
  assert.deepEqual(
    PREPARATION_CHECKLIST.map((p) => p.part),
    ['Part A', 'Part B', 'Part C', 'Part D', 'Part E', 'Part F'],
  );
  assert.equal(FAQ_ITEMS.length, 18);
  assert.ok(FAQ_ITEMS[0].answer.toLowerCase().startsWith('yes'));
  assert.ok(
    FAQ_ITEMS.some((item) => item.question.includes('ManSophy LOK') && item.answer.includes('optional')),
  );
});

test('isPlaceholderFormUrl detects placeholder YOUR_FORM_ID and blank URLs accurately', () => {
  assert.equal(
    isPlaceholderFormUrl('https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true'),
    true,
  );
  assert.equal(isPlaceholderFormUrl(''), true);
  assert.equal(isPlaceholderFormUrl('   '), true);
  assert.equal(
    isPlaceholderFormUrl('https://docs.google.com/forms/d/e/1FAIpQLSeRealForm123/viewform?embedded=true'),
    false,
  );
});

test('isLiveExternalUrl distinguishes real external URLs from placeholder tokens', () => {
  assert.equal(isLiveExternalUrl('[INSERT WEBSITE ADDRESS]'), false);
  assert.equal(isLiveExternalUrl('#contact'), false);
  assert.equal(isLiveExternalUrl('https://bharat101.org'), true);
  assert.equal(isLiveExternalUrl('http://example.com'), true);
});

test('filterFaqs matches case-insensitively across questions and answers', () => {
  assert.equal(filterFaqs(FAQ_ITEMS, '').length, 18);
  assert.equal(filterFaqs(FAQ_ITEMS, '   ').length, 18);

  const marchMatches = filterFaqs(FAQ_ITEMS, '05 March 2027');
  assert.equal(marchMatches.length, 1);
  assert.equal(marchMatches[0].id, 13);

  const feeMatches = filterFaqs(FAQ_ITEMS, 'FEE');
  assert.ok(feeMatches.some((item) => item.id === 3));

  const lokMatches = filterFaqs(FAQ_ITEMS, 'ManSophy LOK');
  assert.equal(lokMatches.length, 1);
  assert.equal(lokMatches[0].id, 17);

  assert.equal(filterFaqs(FAQ_ITEMS, 'nonexistent-keyword-xyz').length, 0);
});
