import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOP_NOMINATIONS_APPS_SCRIPT_URL,
  extractUniqueSectors,
  filterTopNominations,
  parseTopNominationsResponse,
} from './topNominations';

test('TOP_NOMINATIONS_APPS_SCRIPT_URL points to the configured Apps Script endpoint', () => {
  assert.equal(
    TOP_NOMINATIONS_APPS_SCRIPT_URL,
    'https://script.google.com/macros/s/AKfycbwFOcn_Ho_za_EAUVGIm7pUIKCCPhXdBCmha-ihh9xB9AbZdisgpnVU18hT1Y6-NUhB/exec',
  );
});

test('parseTopNominationsResponse extracts only the 6 public fields and strips sensitive fields', () => {
  const parsed = parseTopNominationsResponse({
    status: 'success',
    nominations: [
      {
        unrNumber: ' B101-2027-0005 ',
        fullName: ' Dr. Meera Nair ',
        sector: ' Healthcare & Life Sciences ',
        pastAchievements: ' Pioneered low-cost neonatal diagnostics across 14 districts. ',
        presentProfile: ' Chief Medical Innovator, Bharati Health Institute ',
        futurePlans: ' Scaling rural maternal AI screening to 200 districts by 2032. ',
        // Sensitive fields that MUST NEVER leak through:
        email: 'meera@example.org',
        mobile: '+91 9876543210',
        cvUrl: 'https://drive.google.com/secret-cv',
      },
      {
        // Empty malformed row should be ignored
        unrNumber: '',
        fullName: '',
      },
    ],
  });

  assert.equal(parsed.length, 1);
  assert.deepEqual(Object.keys(parsed[0]).sort(), [
    'fullName',
    'futurePlans',
    'pastAchievements',
    'presentProfile',
    'sector',
    'unrNumber',
  ]);
  assert.equal(parsed[0].unrNumber, 'B101-2027-0005');
  assert.equal(parsed[0].fullName, 'Dr. Meera Nair');
  assert.equal(parsed[0].sector, 'Healthcare & Life Sciences');
  assert.equal('email' in parsed[0], false);
  assert.equal('mobile' in parsed[0], false);
  assert.equal('cvUrl' in parsed[0], false);
});

test('parseTopNominationsResponse handles empty or invalid payloads safely', () => {
  assert.deepEqual(parseTopNominationsResponse(null), []);
  assert.deepEqual(parseTopNominationsResponse({}), []);
  assert.deepEqual(parseTopNominationsResponse({nominations: []}), []);
});

test('extractUniqueSectors and filterTopNominations filter by Full Name, UNR Number, and Sector', () => {
  const sample = parseTopNominationsResponse({
    nominations: [
      {
        unrNumber: 'B101-2027-0005',
        fullName: 'Dr. Meera Nair',
        sector: 'Healthcare & Life Sciences',
        pastAchievements: 'Neonatal innovation',
        presentProfile: 'Chief Medical Innovator',
        futurePlans: 'Rural expansion',
      },
      {
        unrNumber: 'B101-2027-0012',
        fullName: 'Raghavendra Kulkarni',
        sector: 'Enterprise & Entrepreneurship',
        pastAchievements: 'Clean-tech microgrids',
        presentProfile: 'Founder & CEO',
        futurePlans: 'Energy independence for 1,000 villages',
      },
    ],
  });

  assert.deepEqual(extractUniqueSectors(sample), [
    'Enterprise & Entrepreneurship',
    'Healthcare & Life Sciences',
  ]);

  // Search by UNR Number
  assert.equal(filterTopNominations(sample, '0012', 'ALL').length, 1);
  assert.equal(filterTopNominations(sample, '0012', 'ALL')[0].fullName, 'Raghavendra Kulkarni');

  // Search by Full Name (case-insensitive)
  assert.equal(filterTopNominations(sample, 'meera', 'ALL').length, 1);
  assert.equal(filterTopNominations(sample, 'meera', 'ALL')[0].unrNumber, 'B101-2027-0005');

  // Filter by Sector
  assert.equal(
    filterTopNominations(sample, '', 'Enterprise & Entrepreneurship').length,
    1,
  );

  // Combined mismatch
  assert.equal(
    filterTopNominations(sample, 'Meera', 'Enterprise & Entrepreneurship').length,
    0,
  );
});
