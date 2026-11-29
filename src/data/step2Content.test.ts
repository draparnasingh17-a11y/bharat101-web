import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLLECTIVE_SHARING_ITEMS,
  NO_SELF_NOMINATION_POINTS,
  ONE_PAGE_STORY_PROMPTS,
  PRINCIPAL_OPPORTUNITIES,
  STRONG_NOMINATION_CRITERIA,
  THEMATIC_WORKING_GROUPS,
  VERIFICATION_DISCLAIMER_NOTES,
  VERIFICATION_STAGES,
  WHO_CAN_BE_NOMINATED,
  WHO_CAN_NOMINATE,
} from './step2Content';

test('Page 3 Recognition & Opportunities content maintains complete item counts and sequence', () => {
  assert.equal(PRINCIPAL_OPPORTUNITIES.length, 6);
  assert.deepEqual(
    PRINCIPAL_OPPORTUNITIES.map((item) => item.number),
    ['01', '02', '03', '04', '05', '06'],
  );
  assert.equal(THEMATIC_WORKING_GROUPS.length, 6);
  assert.equal(COLLECTIVE_SHARING_ITEMS.length, 4);
});

test('Page 4 Nomination Guidelines content maintains complete criteria, story prompts, and stages', () => {
  assert.equal(WHO_CAN_BE_NOMINATED.length, 3);
  assert.equal(WHO_CAN_NOMINATE.length, 7);
  assert.equal(NO_SELF_NOMINATION_POINTS.length, 3);
  assert.equal(STRONG_NOMINATION_CRITERIA.length, 7);
  assert.equal(ONE_PAGE_STORY_PROMPTS.length, 7);
  assert.deepEqual(
    ONE_PAGE_STORY_PROMPTS.map((item) => item.number),
    [1, 2, 3, 4, 5, 6, 7],
  );
  assert.equal(VERIFICATION_STAGES.length, 5);
  assert.deepEqual(
    VERIFICATION_STAGES.map((item) => item.step),
    ['01', '02', '03', '04', '05'],
  );
  assert.equal(VERIFICATION_DISCLAIMER_NOTES.length, 3);
});
