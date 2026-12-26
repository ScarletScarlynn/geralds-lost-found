import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

test('page has a responsive canvas for Gerald', () => {
  assert.ok(html.includes('<canvas id="game"></canvas>'));
  assert.ok(html.includes('name="viewport"'));
  assert.ok(html.includes('touch-action: none'));
  assert.ok(html.includes('ArrowLeft'));
  assert.ok(html.includes('pointerdown'));
  assert.ok(!html.includes('<script src='));
});
