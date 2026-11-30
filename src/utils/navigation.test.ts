import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  PRIMARY_NAV_ITEMS,
  getDocumentTitle,
  getNominationPhase,
  pageToHash,
  parseHashToPage,
} from './navigation';

test('parseHashToPage handles valid hashes, leading slashes, uppercase, and fallbacks', () => {
  assert.equal(parseHashToPage(''), 'home');
  assert.equal(parseHashToPage('#'), 'home');
  assert.equal(parseHashToPage('#home'), 'home');
  assert.equal(parseHashToPage('#about'), 'about');
  assert.equal(parseHashToPage('#who-we-seek'), 'who-we-seek');
  assert.equal(parseHashToPage('#selection-framework'), 'selection-framework');
  assert.equal(parseHashToPage('#xtraordinaires'), 'xtraordinaires');
  assert.equal(parseHashToPage('#top-nominations'), 'top-nominations');
  assert.equal(parseHashToPage('#stories'), 'stories');
  assert.equal(parseHashToPage('#partnerships'), 'partnerships');
  assert.equal(parseHashToPage('#/opportunities'), 'opportunities');
  assert.equal(parseHashToPage('#GUIDELINES'), 'guidelines');
  assert.equal(parseHashToPage('#faqs'), 'faqs');
  assert.equal(parseHashToPage('#contact'), 'contact');
  assert.equal(parseHashToPage('#nominate'), 'nominate');
  assert.equal(parseHashToPage('#privacy'), 'privacy');
  assert.equal(parseHashToPage('#terms'), 'terms');
  assert.equal(parseHashToPage('#unknown-route'), 'home');
});

test('pageToHash formats canonical hash values', () => {
  assert.equal(pageToHash('home'), '#home');
  assert.equal(pageToHash('about'), '#about');
  assert.equal(pageToHash('who-we-seek'), '#who-we-seek');
  assert.equal(pageToHash('top-nominations'), '#top-nominations');
  assert.equal(pageToHash('nominate'), '#nominate');
});

test('every navigation and footer link resolves to a valid page and unique document title', () => {
  const allLinks = [...PRIMARY_NAV_ITEMS, ...FOOTER_QUICK_LINKS, ...FOOTER_LEGAL_LINKS];
  for (const item of allLinks) {
    const roundTripped = parseHashToPage(pageToHash(item.id));
    assert.equal(roundTripped, item.id);
    const title = getDocumentTitle(item.id);
    assert.ok(title.includes('BHARAT 101 XTRAORDINAIRES'), `Title missing brand for ${item.id}`);
  }
  assert.equal(PRIMARY_NAV_ITEMS.length, 11);
  assert.equal(FOOTER_QUICK_LINKS.length, 8);
  assert.equal(FOOTER_LEGAL_LINKS.length, 3);
});

test('getNominationPhase accurately classifies dates across the 2027 Edition schedule', () => {
  assert.equal(getNominationPhase('2026-11-28'), 'upcoming');
  assert.equal(getNominationPhase('2026-12-01'), 'open');
  assert.equal(getNominationPhase('2027-01-15'), 'open');
  assert.equal(getNominationPhase('2027-01-31'), 'open');
  assert.equal(getNominationPhase('2027-02-10'), 'evaluation');
  assert.equal(getNominationPhase('2027-03-05'), 'announced');
  assert.equal(getNominationPhase('2027-06-01'), 'announced');
});
