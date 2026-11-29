import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EVALUATION_WEIGHTAGE,
  FUTURE_BUILDING_DOMAINS,
  PARTNERSHIP_CATEGORIES,
  SELECTION_JOURNEY_STEPS,
  buildGeneralEnquiryMailtoUrl,
  buildGeneralEnquiryWhatsAppUrl,
  buildPartnershipMailtoUrl,
  buildPartnershipWhatsAppUrl,
  getTotalEvaluationWeightage,
  validateGeneralEnquiryForm,
  validatePartnershipForm,
} from './enquiryHelpers';

test('Selection Framework maintains exact 6 dimensions summing to 100% and 8 journey steps', () => {
  assert.equal(EVALUATION_WEIGHTAGE.length, 6);
  assert.equal(getTotalEvaluationWeightage(), 100);
  assert.equal(SELECTION_JOURNEY_STEPS.length, 8);
  assert.equal(PARTNERSHIP_CATEGORIES.length, 9);
  assert.equal(FUTURE_BUILDING_DOMAINS.length, 8);
});

test('validatePartnershipForm and URL builders work cleanly for partnership enquiries', () => {
  const emptyErrors = validatePartnershipForm({
    organisationName: '',
    website: '',
    contactPerson: '',
    designation: '',
    officialEmail: '',
    mobile: '',
    partnershipCategory: '',
    message: '',
  });
  assert.ok(emptyErrors.organisationName);
  assert.ok(emptyErrors.officialEmail);
  assert.ok(emptyErrors.partnershipCategory);

  const valid = {
    organisationName: 'Bharat Innovation Council',
    website: 'https://bic.example.org',
    contactPerson: 'Rohan Sharma',
    designation: 'Director of Alliances',
    officialEmail: 'rohan@bic.example.org',
    mobile: '+91 98111 44556',
    partnershipCategory: 'Knowledge Partner',
    message: 'Interested in collaborating on the 2027 editorial research.',
  };
  assert.deepEqual(validatePartnershipForm(valid), {});

  const mailto = buildPartnershipMailtoUrl(valid);
  assert.ok(mailto.startsWith('mailto:mansophybiz@gmail.com?'));
  assert.ok(mailto.includes(encodeURIComponent('Knowledge Partner')));

  const wa = buildPartnershipWhatsAppUrl(valid);
  assert.ok(wa.startsWith('https://wa.me/919565440066?text='));
  assert.ok(wa.includes(encodeURIComponent('Bharat Innovation Council')));
});

test('validateGeneralEnquiryForm and URL builders work cleanly for general contact enquiries', () => {
  const valid = {
    name: 'Kavita Rao',
    email: 'kavita@example.org',
    mobile: '+91 98200 12345',
    message: 'Requesting institutional clarification on verification timelines.',
  };
  assert.deepEqual(validateGeneralEnquiryForm(valid), {});
  assert.ok(buildGeneralEnquiryMailtoUrl(valid).startsWith('mailto:mansophybiz@gmail.com?'));
  assert.ok(buildGeneralEnquiryWhatsAppUrl(valid).startsWith('https://wa.me/919565440066?text='));
});
