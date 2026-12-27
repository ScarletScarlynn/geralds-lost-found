import { test } from 'node:test';
import assert from 'node:assert/strict';

import { createRound, matchToTray } from '../src/lost-found.js';
import { playGameSound } from '../src/game-sounds.js';

function makeMockSoundPlayer() {
  const calls = [];
  return {
    calls,
    playMatch() {
      calls.push('match');
    },
    playMisFile() {
      calls.push('mis-file');
    },
    playLastItem() {
      calls.push('last-item');
    }
  };
}

test('mis-file plays the mis-file sound', () => {
  const state = createRound();
  const sounds = makeMockSoundPlayer();
  const result = matchToTray(state, 'umbrella');

  playGameSound(sounds, result, state);

  assert.deepEqual(sounds.calls, ['mis-file']);
});

test('correct match that is not last plays the match sound', () => {
  const state = createRound();
  const sounds = makeMockSoundPlayer();
  const result = matchToTray(state, 'mitten');

  playGameSound(sounds, result, state);

  assert.deepEqual(sounds.calls, ['match']);
});

test('correct match that ends the round plays the last-item chime', () => {
  const state = createRound();
  const sounds = makeMockSoundPlayer();

  const order = ['mitten', 'umbrella', 'sandwich', 'sock', 'lamp'];
  for (let i = 0; i < order.length; i++) {
    const result = matchToTray(state, order[i]);
    if (i === order.length - 1) {
      playGameSound(sounds, result, state);
    }
  }

  assert.deepEqual(sounds.calls, ['last-item']);
});
