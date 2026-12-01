import assert from 'node:assert/strict';
import test from 'node:test';
import { canViewDependentClaim } from '../src/claim-visibility.js';
import { findDependentClaim, listDependentClaims } from '../src/claim-status.js';

function claim(id, sensitive, billed = 100) {
  return { id, status: 'Processed', billed, planPaid: billed * 0.8, sensitive };
}

function input(age, confidential, claims) {
  return {
    authenticated: true,
    subscriber: true,
    dependent: { age, confidential },
    claims
  };
}

test('001-US3-AS1: shows routine and hides sensitive adolescent claims', () => {
  assert.equal(canViewDependentClaim({
    age: 16, confidential: false, sensitive: false
  }), true);
  assert.equal(canViewDependentClaim({
    age: 16, confidential: false, sensitive: true
  }), false);
});

test('001-US3-AS2: hides claims when confidentiality status is unknown', () => {
  const invalidFacts = [
    { age: undefined, confidential: false, sensitive: false },
    { age: -1, confidential: false, sensitive: false },
    { age: 9.5, confidential: false, sensitive: false },
    { age: 9, confidential: undefined, sensitive: false },
    { age: 9, confidential: false, sensitive: undefined }
  ];

  for (const facts of invalidFacts) {
    assert.equal(canViewDependentClaim(facts), false);
  }
});

test("001-US3-AS3: makes confidential child's claim list match an empty list", () => {
  const confidentialClaims = listDependentClaims(input(9, true, [
    claim('SYN-ROUTINE', false),
    claim('SYN-SENSITIVE', true, 900)
  ]));
  const noClaims = listDependentClaims(input(9, false, []));

  assert.deepEqual(confidentialClaims, noClaims);
});

test('001-US3-AS4: keeps hidden adolescent claims out of every list field', () => {
  const routine = claim('SYN-ROUTINE', false);
  const withHiddenSensitiveClaim = listDependentClaims(input(16, false, [
    routine,
    claim('SYN-SENSITIVE', true, 900)
  ]));
  const routineOnly = listDependentClaims(input(16, false, [routine]));

  assert.deepEqual(withHiddenSensitiveClaim, routineOnly);
  assert.deepEqual(withHiddenSensitiveClaim.claims.map(({ id }) => id), ['SYN-ROUTINE']);
  assert.equal(withHiddenSensitiveClaim.count, 1);
  assert.equal(withHiddenSensitiveClaim.billed, 100);
});

test('001-US3-AS5: keeps adult privacy response independent of claims', () => {
  const withClaims = listDependentClaims(input(19, false, [
    claim('SYN-ROUTINE', false),
    claim('SYN-SENSITIVE', true, 900)
  ]));
  const withoutClaims = listDependentClaims(input(19, false, []));

  assert.deepEqual(withClaims, withoutClaims);
  assert.equal(withClaims.message, "Adult dependents' claims are private.");
});

test('001-US3-AS6: returns the same 404 response for hidden and missing claims', () => {
  const subscriberInput = input(16, false, [
    claim('SYN-ROUTINE', false),
    claim('SYN-SENSITIVE', true, 900)
  ]);
  const hiddenClaim = findDependentClaim(subscriberInput, 'SYN-SENSITIVE');
  const missingClaim = findDependentClaim(subscriberInput, 'SYN-MISSING');

  assert.deepEqual(hiddenClaim, missingClaim);
  assert.equal(hiddenClaim.status, 404);
});
