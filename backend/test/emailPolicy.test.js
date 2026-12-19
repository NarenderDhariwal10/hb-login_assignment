import assert from 'node:assert/strict';
import test from 'node:test';
import { isAllowedEmail } from '../src/emailPolicy.js';

test('allows an email from the official domain', () => {
  assert.equal(isAllowedEmail('person@hbplus.fit'), true);
});

test('matches the domain case-insensitively', () => {
  assert.equal(isAllowedEmail('PERSON@HBPLUS.FIT'), true);
});

test('rejects consumer and deceptive domains', () => {
  assert.equal(isAllowedEmail('person@gmail.com'), false);
  assert.equal(isAllowedEmail('person@hbplus.fit.attacker.com'), false);
  assert.equal(isAllowedEmail('person@@hbplus.fit'), false);
});

test('rejects empty and missing email values', () => {
  assert.equal(isAllowedEmail(''), false);
  assert.equal(isAllowedEmail(undefined), false);
  assert.equal(isAllowedEmail(null), false);
});
