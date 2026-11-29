import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AREAS_OF_CONTRIBUTION,
  MAX_UPLOAD_BYTES,
  buildNominationPayload,
  composeStoryWithVision,
  countWords,
  createInitialNominationState,
  extractBase64Payload,
  formatFileSize,
  formatSupportingDocumentStatus,
  normalizeSelfNominationState,
  parseAppsScriptResponse,
  validateNominationForm,
  validateSupportingFile,
} from './nominationForm';

function buildValidState() {
  return {
    ...createInitialNominationState(),
    nominatorName: 'Dr. Arvind Mehta',
    nominatorDesignation: 'Director, National Policy Institute',
    nominatorOrg: 'National Policy Institute',
    nominatorCity: 'New Delhi, Delhi',
    nominatorEmail: 'arvind.mehta@example.org',
    nominatorMobile: '+91 98111 22334',
    relationship: 'Academic collaborator for 8 years',
    nomineeName: 'Ananya Deshmukh',
    nomineeDesignation: 'Founder & Chief Engineer',
    nomineeOrg: 'Gramin Jal Solutions',
    nomineeCity: 'Pune, Maharashtra',
    nomineeEmail: 'ananya@example.org',
    nomineeMobile: '+91 98222 33445',
    nomineeWebsite: 'https://linkedin.com/in/ananya-deshmukh',
    areaOfContribution: AREAS_OF_CONTRIBUTION[3],
    story:
      'Over the last decade, Ananya pioneered low-cost solar atmospheric water harvesting units across 140 drought-prone villages, enabling reliable drinking water access and training local women technicians.',
    supportingLinks: 'https://example.org/impact-report-2026',
    fileData: 'JVBERi0xLjQK',
    fileName: 'profile.pdf',
    fileType: 'application/pdf',
    declarationGoodFaith: true,
    declarationConsent: true,
    declarationNoGuarantee: true,
  };
}

test('validateNominationForm catches all required fields on empty state and passes on valid state', () => {
  const emptyErrors = validateNominationForm(createInitialNominationState());
  assert.ok(emptyErrors.nominatorName);
  assert.ok(emptyErrors.nominatorEmail);
  assert.ok(emptyErrors.nomineeName);
  assert.ok(emptyErrors.nomineeEmail);
  assert.ok(emptyErrors.areaOfContribution);
  assert.ok(emptyErrors.story);
  assert.ok(emptyErrors.declarationGoodFaith);
  assert.ok(emptyErrors.declarationConsent);
  assert.ok(emptyErrors.declarationNoGuarantee);

  const validErrors = validateNominationForm(buildValidState());
  assert.deepEqual(validErrors, {});
});

test('validateNominationForm blocks matching endorser and nominee emails in third-party mode', () => {
  const state = buildValidState();
  state.nomineeEmail = 'ARVIND.MEHTA@EXAMPLE.ORG';
  const errors = validateNominationForm(state);
  assert.ok(errors.nomineeEmail?.includes('Self-Nomination'));
});

test('Self-Nomination validates nominee fields alone and auto-populates nominator fields on submit', () => {
  const state = {
    ...createInitialNominationState(),
    nomineeName: 'Ananya Deshmukh',
    nomineeDesignation: 'Founder & Chief Engineer',
    nomineeOrg: 'Gramin Jal Solutions',
    nomineeCity: 'Pune, Maharashtra',
    nomineeEmail: 'ananya@example.org',
    nomineeMobile: '+91 98222 33445',
    nomineeWebsite: 'https://linkedin.com/in/ananya-deshmukh',
    areaOfContribution: AREAS_OF_CONTRIBUTION[3],
    story:
      'Over the last decade, Ananya pioneered low-cost solar atmospheric water harvesting units across 140 drought-prone villages.',
    vision2047: 'Enable decentralized drinking water resilience across 10,000 rural clusters by 2047.',
    declarationGoodFaith: true,
    declarationConsent: true,
    declarationNoGuarantee: true,
  };
  const errors = validateNominationForm(state, {allowSelfNomination: true});
  assert.deepEqual(errors, {});

  const normalized = normalizeSelfNominationState(state);
  assert.equal(normalized.nominatorName, 'Ananya Deshmukh');
  assert.equal(normalized.nominatorEmail, 'ananya@example.org');
  assert.equal(normalized.relationship, 'Self-Nomination');

  const payload = buildNominationPayload(normalized);
  assert.ok(payload.story.includes('Vision for Bharat@2047:'));
  assert.ok(payload.story.includes('10,000 rural clusters'));
  assert.equal(composeStoryWithVision('Story only', '   '), 'Story only');
});

test('buildNominationPayload emits all 20 required JSON keys with trimmed strings', () => {
  const state = buildValidState();
  state.nominatorName = '  Dr. Arvind Mehta  ';
  const payload = buildNominationPayload(state);
  assert.deepEqual(Object.keys(payload).sort(), [
    'areaOfContribution',
    'fileData',
    'fileName',
    'fileType',
    'nominatorCity',
    'nominatorDesignation',
    'nominatorEmail',
    'nominatorMobile',
    'nominatorName',
    'nominatorOrg',
    'nomineeCity',
    'nomineeDesignation',
    'nomineeEmail',
    'nomineeMobile',
    'nomineeName',
    'nomineeOrg',
    'nomineeWebsite',
    'relationship',
    'story',
    'supportingLinks',
  ]);
  assert.equal(payload.nominatorName, 'Dr. Arvind Mehta');
  assert.equal(AREAS_OF_CONTRIBUTION.length, 7);
});

test('validateSupportingFile enforces allowed formats and 5MB size cap', () => {
  assert.equal(
    validateSupportingFile({name: 'cv.pdf', size: 1024 * 500, type: 'application/pdf'}),
    null,
  );
  assert.equal(
    validateSupportingFile({name: 'photo.png', size: MAX_UPLOAD_BYTES, type: 'image/png'}),
    null,
  );
  assert.ok(
    validateSupportingFile({name: 'archive.zip', size: 1000, type: 'application/zip'})?.includes(
      'Unsupported file format',
    ),
  );
  assert.ok(
    validateSupportingFile({
      name: 'large.pdf',
      size: MAX_UPLOAD_BYTES + 1,
      type: 'application/pdf',
    })?.includes('5 MB'),
  );
});

test('extractBase64Payload strips Data URL prefix cleanly', () => {
  assert.equal(extractBase64Payload('data:application/pdf;base64,JVBERi0xLjQK'), 'JVBERi0xLjQK');
  assert.equal(extractBase64Payload('RAWBASE64'), 'RAWBASE64');
});

test('parseAppsScriptResponse extracts refNumber on success and reports errors cleanly', () => {
  const okRes = parseAppsScriptResponse(
    JSON.stringify({status: 'success', refNumber: 'B101-2027-0001'}),
    true,
  );
  assert.equal(okRes.ok, true);
  assert.equal(okRes.refNumber, 'B101-2027-0001');

  const errRes = parseAppsScriptResponse(
    JSON.stringify({status: 'error', message: 'Missing nominatorEmail'}),
    true,
  );
  assert.equal(errRes.ok, false);
  assert.equal(errRes.errorMessage, 'Missing nominatorEmail');

  const networkErr = parseAppsScriptResponse('Server Error', false);
  assert.equal(networkErr.ok, false);
});

test('countWords and formatFileSize format metrics accurately', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('Inspiring stories for Bharat 2047'), 5);
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(2 * 1024 * 1024), '2.00 MB');
});

test('formatSupportingDocumentStatus formats attached and empty states cleanly', () => {
  assert.equal(
    formatSupportingDocumentStatus('ananya-cv.pdf'),
    'Supporting Document: ananya-cv.pdf — Uploaded ✓',
  );
  assert.equal(formatSupportingDocumentStatus('   '), 'Supporting Document: None attached');
  assert.equal(formatSupportingDocumentStatus(''), 'Supporting Document: None attached');
});
