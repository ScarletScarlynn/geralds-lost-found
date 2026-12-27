import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clearJar, startRound, logMatch, logMisFile, getJar, getSummary, formatSummary } from '../src/jar.js';

test('startRound logs a restart and resets round id', () => {
  clearJar();
  startRound();
  const jar = getJar();
  assert.equal(jar.length, 1);
  assert.equal(jar[0].type, 'restart');
  assert.ok(jar[0].roundId.startsWith('round-'));
});

test('logging matches and mis-files builds summary', () => {
  clearJar();
  startRound();
  logMatch('mitten', 'tray-mitten');
  logMisFile('sock', 'tray-lamp', 'tray-sock');
  const summary = getSummary();
  assert.equal(summary.matches, 1);
  assert.equal(summary.misFiles, 1);
  assert.equal(summary.totalActions, 2);
  assert.equal(summary.tidy, 50);
  assert.match(formatSummary(summary), /1 matched, 1 mis-filed\. Tidy: 50%/);
});

test('clearJar empties the jar', () => {
  clearJar();
  startRound();
  logMatch('umbrella', 'tray-umbrella');
  clearJar();
  assert.equal(getJar().length, 0);
});
