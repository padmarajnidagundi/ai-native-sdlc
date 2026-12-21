import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { checkPrices } from '../src/check-prices.mjs';

const fixture = fileURLToPath(new URL('./fixtures/homepage-2026-12-21.html', import.meta.url));
const script = fileURLToPath(new URL('../src/check-prices.mjs', import.meta.url));
const captured = readFileSync(fixture, 'utf8');
const matching = captured.replace('₹106.39', '₹102.12').replace('₹96.70', '₹95.20');

test('captured page: petrol and diesel conflict, other prices agree', () => {
  assert.deepEqual(checkPrices(captured), [
    { type: 'conflict', price: 'petrol', readings: { card: 102.12, services: 102.12, trending: 106.39 } },
    { type: 'conflict', price: 'diesel', readings: { card: 95.2, trending: 96.7 } },
  ]);
});

test('matching prices: no problems', () => {
  assert.deepEqual(checkPrices(matching), []);
});

test('renamed CSS class: reported as missing, not as a pass', () => {
  const problems = checkPrices(matching.replaceAll('ir-price', 'new-price'));
  assert.deepEqual(problems.map((p) => `${p.type} ${p.price} ${p.place}`), [
    'missing petrol card',
    'missing diesel card',
    'missing gold card',
    'missing silver card',
    'missing usd card',
  ]);
});

test('command exit codes: 0 agree, 1 conflict, 2 unreadable', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-prices-'));
  const run = (file) => spawnSync(process.execPath, [script, file]).status;
  try {
    const good = join(dir, 'matching.html');
    writeFileSync(good, matching);
    assert.equal(run(good), 0);
    assert.equal(run(fixture), 1);
    assert.equal(run(join(dir, 'absent.html')), 2);
  } finally {
    rmSync(dir, { recursive: true });
  }
});
