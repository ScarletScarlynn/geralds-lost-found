import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  ITEM_TYPES,
  TRAY_TYPES,
  createRound,
  restartRound,
  matchToTray,
  getSummary
} from '../src/lost-found.js';

test('known items and trays are in place', () => {
  assert.deepEqual([...ITEM_TYPES], ['mitten', 'umbrella', 'sandwich', 'sock', 'lamp']);
  assert.deepEqual([...TRAY_TYPES], [...ITEM_TYPES]);
});

test('correct match removes the item, scores, and keeps the round going', () => {
  const state = createRound();
  assert.equal(state.currentItem, 'mitten');

  const result = matchToTray(state, 'mitten');

  assert.equal(result.correct, true);
  assert.equal(result.scoreDelta, 10);
  assert.equal(result.jarDelta, 0);
  assert.equal(state.remainingItems.includes('mitten'), false);
  assert.deepEqual(state.matched, ['mitten']);
  assert.equal(state.score, 10);
  assert.equal(state.jar, 0);
  assert.equal(state.roundOver, false);
  assert.equal(state.currentItem, 'umbrella');
});

test('mis-file keeps the item current, lowers score, and fills the jar', () => {
  const state = createRound();

  const result = matchToTray(state, 'umbrella');

  assert.equal(result.correct, false);
  assert.equal(result.scoreDelta, -5);
  assert.equal(result.jarDelta, 1);
  assert.equal(state.currentItem, 'mitten');
  assert.deepEqual(state.misFiled, ['mitten']);
  assert.equal(state.score, -5);
  assert.equal(state.jar, 1);
  assert.equal(state.roundOver, false);
});

test('a full round with only correct matches finishes with a clean summary', () => {
  const state = createRound();
  const order = ['mitten', 'umbrella', 'sandwich', 'sock', 'lamp'];

  for (const tray of order) {
    const result = matchToTray(state, tray);
    assert.equal(result.correct, true);
  }

  assert.equal(state.remainingItems.length, 0);
  assert.equal(state.roundOver, true);
  assert.equal(state.score, 50);
  assert.equal(state.jar, 0);

  const summary = getSummary(state);
  assert.equal(summary.totalMatched, 5);
  assert.equal(summary.totalMisFiled, 0);
  assert.equal(summary.roundOver, true);
});

test('restartRound returns a fresh state after mis-files', () => {
  const state = createRound();
  matchToTray(state, 'sock');

  const fresh = restartRound();

  assert.equal(fresh.score, 0);
  assert.equal(fresh.jar, 0);
  assert.equal(fresh.roundOver, false);
  assert.deepEqual(fresh.matched, []);
  assert.deepEqual(fresh.misFiled, []);
  assert.equal(fresh.currentItem, 'mitten');
});
