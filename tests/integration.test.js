import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setupJarIntegration, EVENTS } from '../src/integration.js';
import { clearJar, getJar } from '../src/jar.js';

function createTarget() {
  const listeners = {};
  return {
    addEventListener(type, fn) {
      (listeners[type] || (listeners[type] = [])).push(fn);
    },
    removeEventListener(type, fn) {
      listeners[type] = (listeners[type] || []).filter((f) => f !== fn);
    },
    emit(type, detail) {
      for (const fn of listeners[type] || []) {
        fn({ detail });
      }
    }
  };
}

test('jar integration logs match, mis-file, and restart events', () => {
  clearJar();
  const target = createTarget();
  const cleanup = setupJarIntegration(target);

  target.emit(EVENTS.MATCH, { item: 'mitten', tray: 'tray-mitten' });
  target.emit(EVENTS.MIS_FILE, { item: 'sock', tray: 'tray-lamp', expected: 'tray-sock' });
  target.emit(EVENTS.RESTART);

  const jar = getJar();
  assert.equal(jar.length, 3);
  assert.equal(jar[0].type, 'match');
  assert.equal(jar[0].item, 'mitten');
  assert.equal(jar[0].tray, 'tray-mitten');
  assert.equal(jar[1].type, 'mis-file');
  assert.equal(jar[1].expected, 'tray-sock');
  assert.equal(jar[2].type, 'restart');

  cleanup();
});
