import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, run } from '../src/cli.ts';

test('parses text and default shift', () => {
  const options = parseArgs(['Attack']);
  assert.equal(options.text, 'Attack');
  assert.equal(options.shift, 3);
  assert.equal(options.decode, false);
});

test('parses decode and shift flags', () => {
  const options = parseArgs(['Dwwdfn', '--shift', '3', '--decode']);
  assert.equal(options.text, 'Dwwdfn');
  assert.equal(options.shift, 3);
  assert.equal(options.decode, true);
});

test('run encodes text', () => {
  const lines: string[] = [];
  const code = run(['Hello', '--shift', '1'], (line) => lines.push(line));
  assert.equal(code, 0);
  assert.deepEqual(lines, ['Ifmmp']);
});

test('run decodes text', () => {
  const lines: string[] = [];
  const code = run(['Ifmmp', '--shift', '1', '--decode'], (line) => lines.push(line));
  assert.equal(code, 0);
  assert.deepEqual(lines, ['Hello']);
});

test('missing text returns exit code two', () => {
  const lines: string[] = [];
  const code = run([], (line) => lines.push(line));
  assert.equal(code, 2);
  assert.deepEqual(lines, ['error: missing text']);
});

test('unknown option returns exit code two', () => {
  const lines: string[] = [];
  const code = run(['Hello', '--bogus'], (line) => lines.push(line));
  assert.equal(code, 2);
  assert.equal(lines[0], 'error: unknown option: --bogus');
});
