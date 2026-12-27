/**
 * SlipPrintBench 核心排版与核查引擎：58mm/80mm/4×6 列宽折行、纸卷预算、SP01–SP10、5,000 行 CSV 审核与零脚本 @page 打印单。
 */
import { ALLOWED_STATIONS } from './presets.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function paperColsForMm(mm) {
  const w = Number(mm);
  if (w === 58) return 32;
  if (w === 102) return 64;
  return 48;
}

export function wrapThermalLine(text, cols) {
  const limit = Math.max(12, Math.floor(num(cols, 48)));
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [''];
  const words = clean.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (w.length > limit) {
      if (cur) { lines.push(cur); cur = ''; }
      for (let i = 0; i < w.length; i += limit) lines.push(w.slice(i, i + limit));
      continue;
    }
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= limit) cur = next;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

const PAN_PATTERN = /\b(?:\d[ -]*?){14,15}\d\b/;

export function evaluateSlipLayout(spec) {
  const cols = paperColsForMm(spec.paperMm);
  const items = spec.items || [];
  const priceColWidth = spec.hidePrices ? 0 : 8;
  const labelCols = Math.max(12, cols - priceColWidth - 4);
  const stationSet = new Set(ALLOWED_STATIONS);

  let totalItemLines = 0;
  let overflowCount = 0;
  let unroutedCount = 0;
  let subtotal = 0;
  let totalCopies = 0;
  const stationCounts = new Map();

  const renderedItems = items.map((it) => {
    const qty = Math.max(1, num(it.qty, 1));
    const price = Math.max(0, num(it.price, 0));
    const copies = Math.max(1, num(it.copies, 1));
    const rawLine = `${qty}x ${it.title}`;
    const wrapped = wrapThermalLine(rawLine, labelCols);
    const isOverflow = wrapped.length > 2;
    const station = String(it.station || '').trim().toLowerCase();
    const routedOk = stationSet.has(station);

    if (isOverflow) overflowCount++;
    if (!routedOk) unroutedCount++;
    totalItemLines += wrapped.length;
    totalCopies = Math.max(totalCopies, copies);
    subtotal += qty * price;
    stationCounts.set(station || 'unassigned', (stationCounts.get(station || 'unassigned') || 0) + 1);

    return {
      ...it,
      qty,
      price,
      copies,
      station: station || 'unassigned',
      routedOk,
      wrappedLines: wrapped,
      isOverflow,
      lineTotal: +(qty * price).toFixed(2),
    };
  });

  const headerLines = spec.hidePrices ? 4 : 5;
  const noteLines = spec.note ? wrapThermalLine(`Note: ${spec.note}`, cols).length : 0;
  const totalLines = headerLines + totalItemLines + noteLines + (spec.hidePrices ? 2 : 3);
  const ticketMm = +(28 + totalLines * 4.2 + 14).toFixed(1);
  const monthlyOrders = Math.max(0, num(spec.monthlyOrders, 1000));
  const rollMeters = Math.max(5, num(spec.rollMeters, 80));
  const rollCostUsd = Math.max(0, num(spec.rollCostUsd, 2.1));
  const monthlyMeters = (monthlyOrders * ticketMm * Math.max(1, totalCopies)) / 1000;
  const rollsPerMonth = monthlyMeters / rollMeters;
  const annualPaperUsd = rollsPerMonth * 12 * rollCostUsd;

  const combinedText = `${spec.note || ''} ${items.map((x) => x.title).join(' ')}`;
  const hasPanPattern = PAN_PATTERN.test(combinedText);

  const verdict = (unroutedCount > 0 || hasPanPattern || items.length === 0 || ticketMm > 260)
    ? 'RISK'
    : (overflowCount > 0 || ticketMm > 220 ? 'REVIEW' : 'SAFE');

  return {
    paperMm: Number(spec.paperMm) || 80,
    cols,
    labelCols,
    renderedItems,
    totalLines,
    overflowCount,
    unroutedCount,
    subtotal: +subtotal.toFixed(2),
    ticketMm,
    monthlyMeters: +monthlyMeters.toFixed(1),
    rollsPerMonth: +rollsPerMonth.toFixed(2),
    annualPaperUsd: +annualPaperUsd.toFixed(2),
    stationSummary: [...stationCounts.entries()].map(([name, count]) => ({ name, count })),
    hasPanPattern,
    verdict,
  };
}

export function parseCsvRfc4180(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const s = String(text ?? '').replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inQuotes) {
      if (ch === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field); field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

const FORMULA_PREFIX = /^[=+\-@\t\r]/;
const PURE_NEG_NUM = /^-\d+(\.\d+)?$/;
const VALID_MM = new Set([58, 80, 102]);
const VALID_STATIONS = new Set(ALLOWED_STATIONS);

export function auditSlipCsv(csvText, maxRows = 5000) {
  const matrix = parseCsvRfc4180(csvText);
  if (matrix.length < 2) {
    return { headers: [], rows: [], totalRows: 0, truncated: false, issueCount: 0, formulaCount: 0, cleanPct: 100 };
  }
  const headers = matrix[0].map((h) => h.trim().toLowerCase());
  const idx = (n) => headers.indexOf(n);
  const iSku = idx('sku'), iTitle = idx('title'), iCat = idx('category');
  const iSt = idx('station'), iMm = idx('paper_mm'), iCopies = idx('copies');
  const iHide = idx('hide_price'), iNotes = idx('notes');

  const body = matrix.slice(1);
  const truncated = body.length > maxRows;
  const slice = body.slice(0, maxRows);
  const seenSku = new Set();
  const rows = [];
  let issueCount = 0;
  let formulaCount = 0;
  const numCols = new Set([iMm, iCopies]);

  for (let r = 0; r < slice.length; r++) {
    const raw = slice[r];
    const get = (i) => (i >= 0 ? String(raw[i] ?? '').trim() : '');
    const sku = get(iSku);
    const title = get(iTitle);
    const category = get(iCat);
    const station = get(iSt).toLowerCase();
    const paperMm = Number(get(iMm));
    const copies = Number(get(iCopies));
    const hidePrice = get(iHide);
    const notes = get(iNotes);

    const flags = [];
    let hasFormula = false;
    for (let c = 0; c < raw.length; c++) {
      const val = String(raw[c] ?? '').trim();
      if (!val) continue;
      if (FORMULA_PREFIX.test(val) && !(numCols.has(c) && PURE_NEG_NUM.test(val))) hasFormula = true;
    }
    if (hasFormula) { flags.push('FORMULA_RISK'); formulaCount++; }

    if (!sku || !title || !station || !Number.isFinite(paperMm) || !Number.isFinite(copies)) {
      flags.push('MISSING_FIELD');
    }
    if (sku) {
      const key = sku.toUpperCase();
      if (seenSku.has(key)) flags.push('DUPLICATE_SKU');
      else seenSku.add(key);
    }
    if (station && !VALID_STATIONS.has(station)) {
      flags.push('UNROUTED_STATION');
    }
    if (Number.isFinite(paperMm) && !VALID_MM.has(paperMm)) {
      flags.push('INVALID_PAPER_MM');
    }
    if (Number.isFinite(copies) && (copies < 1 || copies > 5)) {
      flags.push('EXCESSIVE_COPIES');
    }
    if (title && VALID_MM.has(paperMm)) {
      const labelCols = Math.max(12, paperColsForMm(paperMm) - 12);
      if (wrapThermalLine(`1x ${title}`, labelCols).length > 2) flags.push('TITLE_OVERFLOW_WRAP');
    }

    if (flags.length > 0) issueCount++;
    rows.push({
      rowNum: r + 1,
      raw,
      sku,
      title,
      category,
      station,
      paperMm: Number.isFinite(paperMm) ? paperMm : 0,
      copies: Number.isFinite(copies) ? copies : 0,
      hidePrice,
      notes,
      flags,
    });
  }
  const cleanPct = rows.length ? Math.round(((rows.length - issueCount) / rows.length) * 100) : 100;
  return { headers, rows, totalRows: rows.length, truncated, issueCount, formulaCount, cleanPct };
}

function csvCellEscape(val, isNumeric = false) {
  let s = String(val ?? '');
  if (FORMULA_PREFIX.test(s) && !(isNumeric && PURE_NEG_NUM.test(s))) s = `'${s}`;
  if (/[",\n\r]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportSafeCsv(audit) {
  const numCols = new Set(['paper_mm', 'copies']);
  const head = audit.headers.join(',');
  const lines = audit.rows.map((r) => audit.headers.map((h, i) => csvCellEscape(r.raw[i] ?? '', numCols.has(h))).join(','));
  return `\uFEFF${head}\n${lines.join('\n')}`;
}

export function renderPrintSlipHtml(spec, includeNotice = true) {
  const wMm = Number(spec.paperMm) || 80;
  const pageSize = wMm === 102 ? '102mm 152mm' : `${wMm}mm auto`;
  const title = escapeHtml(spec.storeName || 'Order Slip');
  const ref = escapeHtml(spec.orderRef || '#0000');
  const rows = (spec.items || []).map((it) => {
    const qty = Math.max(1, num(it.qty, 1));
    const amt = spec.hidePrices ? '' : `<td class="n">$${(qty * num(it.price, 0)).toFixed(2)}</td>`;
    return `<tr><td>${qty}x ${escapeHtml(it.title)}</td><td>${escapeHtml(it.station)}</td>${amt}</tr>`;
  }).join('');
  const totalRow = spec.hidePrices
    ? ''
    : `<tfoot><tr><th scope="row" colspan="2">Total</th><td class="n">$${(spec.items || []).reduce((s, it) => s + num(it.qty, 1) * num(it.price, 0), 0).toFixed(2)}</td></tr></tfoot>`;
  const note = spec.note ? `<p>${escapeHtml(spec.note)}</p>` : '';
  const disc = includeNotice ? '<p class="d">Packing / kitchen layout slip only; not a fiscal tax invoice.</p>' : '';
  const headPrice = spec.hidePrices ? '' : '<th class="n">Amt</th>';
  return `<section class="spc"><style>@page{size:${pageSize};margin:3mm}.spc{font:11px/1.35 monospace;color:#1a1d1a;max-width:${wMm === 58 ? 220 : (wMm === 102 ? 380 : 300)}px;padding:8px;border:1px dashed #9ca39b;background:#fffdf7}.spc b{display:block;font-size:12px}.spc table{width:100%;border-collapse:collapse;margin:6px 0}.spc th,.spc td{padding:3px 2px;border-bottom:1px solid #e2e4dc;text-align:left;vertical-align:top}.spc .n{text-align:right;white-space:nowrap}.spc p{margin:4px 0 0;font-size:10px}.spc .d{color:#525c53}</style><b>${title} · ${ref}</b><table><thead><tr><th>Item</th><th>Stn</th>${headPrice}</tr></thead><tbody>${rows}</tbody>${totalRow}</table>${note}${disc}</section>`;
}

export function runSlipChecks(spec, csvAudit, includeNotice = true) {
  const ev = evaluateSlipLayout(spec);
  const html = renderPrintSlipHtml(spec, includeNotice);
  const cardBytes = new TextEncoder().encode(html).length;
  const validPaper = VALID_MM.has(Number(spec.paperMm));
  const validCopies = (spec.items || []).every((it) => num(it.copies, 1) >= 1 && num(it.copies, 1) <= 5);
  return [
    { id: 'SP01', labelEn: 'Supported paper width (58mm, 80mm, or 4x6 in)', labelZh: '支持的标准纸宽（58mm / 80mm / 4×6"）', pass: validPaper },
    { id: 'SP02', labelEn: 'Zero wrapped title overflows (> 2 lines)', labelZh: '无菜品或商品名折行超过 2 行', pass: ev.overflowCount === 0 },
    { id: 'SP03', labelEn: 'All items assigned to active print stations', labelZh: '全部条目已分派至有效打印工位', pass: ev.unroutedCount === 0 },
    { id: 'SP04', labelEn: `Ticket height <= 220 mm (${ev.ticketMm} mm)`, labelZh: `单张小票长度不超 220 mm（实测 ${ev.ticketMm} mm）`, pass: ev.ticketMm <= 220 },
    { id: 'SP05', labelEn: 'Print copies within 1–5 per line item', labelZh: '单品打印份数控制在 1–5 份内', pass: validCopies },
    { id: 'SP06', labelEn: 'No 15–16 digit card-number patterns detected', labelZh: '备注与标题未混入疑似卡号长数字', pass: !ev.hasPanPattern },
    { id: 'SP07', labelEn: `Monthly paper roll forecast valid (${ev.rollsPerMonth} rolls)`, labelZh: `月度纸卷预算正常（约 ${ev.rollsPerMonth} 卷）`, pass: ev.rollsPerMonth > 0 && ev.rollsPerMonth < 500 },
    { id: 'SP08', labelEn: `Zero-JS @page print slip under 2 KB (${cardBytes} B)`, labelZh: `零脚本打印单体积低于 2 KB（${cardBytes} B）`, pass: cardBytes < 2048 },
    { id: 'SP09', labelEn: 'Print-station CSV audit clean (0 anomalies)', labelZh: '打印分单表核查无异常', pass: (csvAudit?.issueCount ?? 0) === 0 },
    { id: 'SP10', labelEn: 'Non-fiscal formatting notice attached', labelZh: '打印单已附非税控发票说明', pass: Boolean(includeNotice) },
  ];
}

export function buildCostMatrix() {
  const counts = [1, 3, 5, 10];
  return [
    { name: 'Automatic Print + Print Invoices', billing: '$198 / site / yr', totals: counts.map((n) => 198 * 3 * n) },
    { name: 'Automatic Order Printing', billing: '$119 / site / yr', totals: counts.map((n) => 119 * 3 * n) },
    { name: 'Print Invoices & Packing Lists', billing: '$79 / site / yr', totals: counts.map((n) => 79 * 3 * n) },
    { name: 'SlipPrintBench Pro', billing: '$19 one-time', isSelf: true, totals: counts.map(() => 19) },
  ];
}
