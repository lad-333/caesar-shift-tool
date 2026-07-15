import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeCaesar, detectAlphabet, encodeCaesar } from '../src/caesar.ts';

test('detects latin letters', () => {
  assert.equal(detectAlphabet('Hello, world!'), 'latin');
});

test('detects cyrillic letters', () => {
  assert.equal(detectAlphabet('Привет'), 'cyrillic');
});

test('detects greek letters', () => {
  assert.equal(detectAlphabet('Αθήνα'), 'greek');
});

test('shifts latin letters with wrap', () => {
  assert.equal(encodeCaesar('Attack at dawn', 3), 'Dwwdfn dw gdzq');
});

test('decodes a round trip', () => {
  const encoded = encodeCaesar('Meet me at noon', 11);
  assert.equal(decodeCaesar(encoded, 11), 'Meet me at noon');
});

test('negative shifts wrap backward', () => {
  assert.equal(encodeCaesar('abc', -1), 'zab');
});

test('preserves punctuation and unsupported text', () => {
  assert.equal(encodeCaesar('abc, 123!', 1), 'bcd, 123!');
  assert.equal(encodeCaesar('123 !?', 9), '123 !?');
});
