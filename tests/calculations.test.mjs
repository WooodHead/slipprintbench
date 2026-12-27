import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS, CLEAN_CSV_SAMPLE, ISSUE_CSV_SAMPLE } from '../src/presets.js';
import {
  paperColsForMm,
  wrapThermalLine,
  evaluateSlipLayout,
  auditSlipCsv,
  exportSafeCsv,
  renderPrintSlipHtml,
  runSlipChecks,
  buildCostMatrix,
} from '../src/calculations.js';

test('evaluateSlipLayout passes all 3 presets with SAFE verdict', () => {
  assert.equal(paperColsForMm(58), 32);
  assert.equal(paperColsForMm(80), 48);
  assert.equal(paperColsForMm(102), 64);
  for (const p of PRESETS) {
    const ev = evaluateSlipLayout(p);
    assert.equal(ev.verdict, 'SAFE', `${p.id} verdict=${ev.verdict} ov=${ev.overflowCount} un=${ev.unroutedCount} mm=${ev.ticketMm}`);
    assert.equal(ev.overflowCount, 0);
    assert.equal(ev.unroutedCount, 0);
    assert.ok(ev.rollsPerMonth > 0);
  }
});

test('evaluateSlipLayout flags overflow wrap, unrouted station, and PAN pattern', () => {
  const broken = structuredClone(PRESETS[1]);
  broken.items[0].title = 'Extra Large Double-Shot Artisanal Seasonal Caramelized Oat Latte With Extra Foam';
  broken.items[1].station = 'unknown-dock';
  broken.note = 'Call card 4111 1111 1111 1111';
  const ev = evaluateSlipLayout(broken);
  assert.equal(ev.verdict, 'RISK');
  assert.ok(ev.overflowCount >= 1);
  assert.ok(ev.unroutedCount >= 1);
  assert.equal(ev.hasPanPattern, true);
  assert.ok(wrapThermalLine('hello world test line wrapping', 12).length >= 3);
});

test('auditSlipCsv flags all 7 compatibility and hygiene defects', () => {
  const clean = auditSlipCsv(CLEAN_CSV_SAMPLE);
  assert.equal(clean.issueCount, 0);
  assert.equal(clean.cleanPct, 100);
  const bad = auditSlipCsv(ISSUE_CSV_SAMPLE);
  const allFlags = new Set(bad.rows.flatMap((r) => r.flags));
  for (const expected of [
    'TITLE_OVERFLOW_WRAP',
    'UNROUTED_STATION',
    'INVALID_PAPER_MM',
    'EXCESSIVE_COPIES',
    'DUPLICATE_SKU',
    'FORMULA_RISK',
    'MISSING_FIELD',
  ]) {
    assert.ok(allFlags.has(expected), `Missing flag ${expected}, saw: ${[...allFlags].join(',')}`);
  }
});

test('exportSafeCsv escapes formula prefix and adds UTF-8 BOM', () => {
  const bad = auditSlipCsv(ISSUE_CSV_SAMPLE);
  const csv = exportSafeCsv(bad);
  assert.ok(csv.startsWith('\uFEFFsku,title,'));
  assert.ok(csv.includes("'=CMD|"));
});

test('renderPrintSlipHtml stays under 2048 bytes, zero script, omits COGS, includes @page', () => {
  const html = renderPrintSlipHtml(PRESETS[2], true);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes < 2048, `Slip too large: ${bytes} B`);
  assert.ok(!/<script/i.test(html));
  assert.ok(/@page\{size:102mm 152mm/.test(html));
  const bodyOnly = html.replace(/<style>[\s\S]*?<\/style>/i, '');
  assert.ok(!/cogs|margin/i.test(bodyOnly));
  assert.ok(!/\$38\.00/.test(bodyOnly)); // gift packing slip hides prices
  assert.ok(/not a fiscal tax invoice/i.test(bodyOnly));
});

test('runSlipChecks passes 10/10 on clean preset and CSV', () => {
  const clean = auditSlipCsv(CLEAN_CSV_SAMPLE);
  const checks = runSlipChecks(PRESETS[0], clean, true);
  assert.equal(checks.length, 10);
  for (const c of checks) assert.equal(c.pass, true, `${c.id} failed`);
});

test('buildCostMatrix computes 4x4 three-year totals saving up to $5,921', () => {
  const m = buildCostMatrix();
  assert.equal(m.length, 4);
  assert.deepEqual(m[0].totals, [594, 1782, 2970, 5940]);
  assert.deepEqual(m[3].totals, [19, 19, 19, 19]);
  assert.equal(m[0].totals[3] - m[3].totals[3], 5921);
});
