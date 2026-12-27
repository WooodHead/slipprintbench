/**
 * SlipPrintBench 四页签工作台：排版与纸卷预算、SP01–SP10 与成本矩阵、5,000 行路由 CSV 审核、零脚本 @page HTML 与 90 天简报。
 */
import { SITE } from './identity.js';
import { PRESETS, ALLOWED_STATIONS, CLEAN_CSV_SAMPLE, ISSUE_CSV_SAMPLE } from './presets.js';
import {
  escapeHtml,
  evaluateSlipLayout,
  auditSlipCsv,
  exportSafeCsv,
  renderPrintSlipHtml,
  runSlipChecks,
  buildCostMatrix,
} from './calculations.js';
import { fetchAccountState, startCheckout } from './login.js';

const IS_ZH = document.documentElement.lang.startsWith('zh');
let state = structuredClone(PRESETS[0]);
let includeNotice = true;
let account = { signedIn: false, pro: false, token: '' };
let csvText = CLEAN_CSV_SAMPLE;
let csvAudit = auditSlipCsv(csvText, SITE.freeMaxRows);

function maxRowsAllowed() {
  return account.pro ? SITE.proMaxRows : SITE.freeMaxRows;
}

function downloadFile(name, content, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function renderItemsTable() {
  const body = document.getElementById('items-tbody');
  const sum = document.getElementById('summary-panel');
  if (!body || !sum) return;
  const ev = evaluateSlipLayout(state);

  body.innerHTML = ev.renderedItems.map((it, i) => `
    <tr>
      <td><input class="sp-cell-in" type="text" data-field="title" data-idx="${i}" value="${escapeHtml(it.title)}"></td>
      <td><select class="sp-cell-sel" data-field="station" data-idx="${i}">${ALLOWED_STATIONS.map((st) => `<option value="${st}" ${it.station === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
      <td class="sp-num"><input class="sp-mini" type="number" min="1" max="99" step="1" data-field="qty" data-idx="${i}" value="${it.qty}"></td>
      <td class="sp-num"><input class="sp-mini" type="number" min="1" max="9" step="1" data-field="copies" data-idx="${i}" value="${it.copies}"></td>
      <td class="sp-num"><span class="sp-pill ${it.isOverflow ? 'sp-pill-warn' : 'sp-pill-ok'}">${it.wrappedLines.length}L</span></td>
    </tr>
  `).join('');

  body.querySelectorAll('[data-field]').forEach((el) => {
    el.addEventListener('change', (e) => {
      const i = Number(e.target.dataset.idx);
      const f = e.target.dataset.field;
      if (f === 'qty' || f === 'copies') state.items[i][f] = Math.max(1, Number(e.target.value) || 1);
      else state.items[i][f] = e.target.value;
      renderAll();
    });
  });

  const vCls = ev.verdict === 'SAFE' ? 'sp-pill-ok' : (ev.verdict === 'RISK' ? 'sp-pill-no' : 'sp-pill-warn');
  sum.innerHTML = `
    <div class="sp-sheet-head">
      <span class="sp-sheet-title">${IS_ZH ? '排样与耗材摘要' : 'Layout & Roll Summary'}</span>
      <span class="sp-pill ${vCls}">${ev.verdict}</span>
    </div>
    <div class="sp-kpi-2">
      <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '单行宽度' : 'COLUMN WIDTH'}</div><div class="sp-kpi-val sp-kpi-accent">${ev.cols} col</div></div>
      <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '单张票长' : 'TICKET HEIGHT'}</div><div class="sp-kpi-val">${ev.ticketMm} mm</div></div>
      <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '月耗纸卷' : 'ROLLS / MO'}</div><div class="sp-kpi-val">${ev.rollsPerMonth}</div></div>
      <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '年纸卷费' : 'PAPER / YR'}</div><div class="sp-kpi-val">$${ev.annualPaperUsd.toFixed(0)}</div></div>
    </div>
    <div class="sp-ticket sp-ticket-compact">
      <div class="sp-tear"></div>
      <div class="sp-ticket-head"><strong>${escapeHtml(state.storeName)}</strong><div>${escapeHtml(state.orderRef)} · ${ev.paperMm === 102 ? '4×6"' : `${ev.paperMm}mm`}</div></div>
      <div class="sp-rule"></div>
      ${ev.renderedItems.map((it) => `<div class="sp-trow ${it.isOverflow ? 'is-over' : ''}"><span>${escapeHtml(it.wrappedLines.join(' / '))}</span><span>${state.hidePrices ? escapeHtml(it.station) : `$${it.lineTotal.toFixed(2)}`}</span></div>`).join('')}
      <div class="sp-rule"></div>
      ${state.hidePrices ? `<div class="sp-tmeta" style="text-align:center">${IS_ZH ? '已隐藏价格' : 'PRICES HIDDEN'}</div>` : `<div class="sp-trow sp-tfoot"><span>TOTAL</span><span>$${ev.subtotal.toFixed(2)}</span></div>`}
      <div class="sp-tear sp-tear-b"></div>
    </div>
  `;
}

function renderQaAndCost() {
  const list = document.getElementById('qa-list');
  const badge = document.getElementById('qa-badge');
  const costBody = document.getElementById('cost-tbody');
  if (!list || !costBody) return;
  const checks = runSlipChecks(state, csvAudit, includeNotice);
  const passed = checks.filter((c) => c.pass).length;
  if (badge) {
    badge.textContent = `${passed}/10 (${passed * 10}%)`;
    badge.className = `sp-pill ${passed === 10 ? 'sp-pill-ok' : 'sp-pill-warn'}`;
  }
  list.innerHTML = checks.map((c) => `
    <div class="sp-check-row">
      <span class="sp-code">${c.id}</span>
      <span class="sp-check-lbl">${escapeHtml(IS_ZH ? c.labelZh : c.labelEn)}</span>
      <span class="sp-pill ${c.pass ? 'sp-pill-ok' : 'sp-pill-no'}">${c.pass ? 'PASS' : 'FIX'}</span>
    </div>
  `).join('');

  costBody.innerHTML = buildCostMatrix().map((row) => `
    <tr class="${row.isSelf ? 'sp-cost-best' : ''}">
      <td><strong>${escapeHtml(row.name)}</strong></td>
      <td>${escapeHtml(row.billing)}</td>
      ${row.totals.map((v) => `<td class="sp-num">$${v.toLocaleString()}</td>`).join('')}
    </tr>
  `).join('');
}

function renderCsv() {
  csvAudit = auditSlipCsv(csvText, maxRowsAllowed());
  const stats = document.getElementById('csv-stats');
  const tbody = document.getElementById('csv-tbody');
  if (!stats || !tbody) return;
  stats.innerHTML = `
    <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '行数' : 'ROWS'}</div><div class="sp-kpi-val">${csvAudit.totalRows}${csvAudit.truncated ? '+' : ''}</div></div>
    <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '异常行' : 'ISSUES'}</div><div class="sp-kpi-val">${csvAudit.issueCount}</div></div>
    <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '公式风险' : 'FORMULA'}</div><div class="sp-kpi-val">${csvAudit.formulaCount}</div></div>
    <div class="sp-kpi"><div class="sp-kpi-lbl">${IS_ZH ? '干净度' : 'CLEAN %'}</div><div class="sp-kpi-val sp-kpi-accent">${csvAudit.cleanPct}%</div></div>
  `;
  tbody.innerHTML = csvAudit.rows.slice(0, 60).map((r) => `
    <tr>
      <td>${r.rowNum}</td>
      <td><strong>${escapeHtml(r.sku)}</strong></td>
      <td>${escapeHtml(r.station || '—')}</td>
      <td class="sp-num">${r.paperMm || '—'}</td>
      <td class="sp-num">${r.copies || '—'}</td>
      <td>${r.flags.length ? r.flags.map((f) => `<span class="sp-pill sp-pill-no">${f}</span>`).join(' ') : '<span class="sp-pill sp-pill-ok">OK</span>'}</td>
    </tr>
  `).join('');
}

function renderCard() {
  const preview = document.getElementById('card-preview');
  const code = document.getElementById('card-code');
  const byteEl = document.getElementById('card-bytes');
  if (!preview || !code) return;
  const html = renderPrintSlipHtml(state, includeNotice);
  const bytes = new TextEncoder().encode(html).length;
  preview.innerHTML = html;
  code.value = html;
  if (byteEl) {
    byteEl.textContent = `${bytes} B`;
    byteEl.className = `sp-pill ${bytes < 2048 ? 'sp-pill-ok' : 'sp-pill-no'}`;
  }
}

function renderAll() {
  renderItemsTable();
  renderQaAndCost();
  renderCsv();
  renderCard();
}

function switchTab(id) {
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === id));
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== id; });
}

function loadPreset(id) {
  const p = PRESETS.find((x) => x.id === id) || PRESETS[0];
  state = structuredClone(p);
  document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b.dataset.preset === p.id));
  document.getElementById('in-paper-mm').value = String(state.paperMm);
  document.getElementById('in-orders').value = state.monthlyOrders;
  document.getElementById('in-roll-m').value = state.rollMeters;
  document.getElementById('in-hide-prices').checked = state.hidePrices;
  document.getElementById('in-store-name').value = state.storeName;
  renderAll();
}

function requireProOrPrompt(btn) {
  if (account.pro) return true;
  startCheckout(btn);
  return false;
}

async function init() {
  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => loadPreset(b.dataset.preset)));

  const csvIn = document.getElementById('csv-input');
  if (csvIn) {
    csvIn.value = csvText;
    csvIn.addEventListener('input', () => { csvText = csvIn.value; renderCsv(); renderQaAndCost(); });
  }
  document.getElementById('btn-csv-clean')?.addEventListener('click', () => { csvText = CLEAN_CSV_SAMPLE; if (csvIn) csvIn.value = csvText; renderCsv(); renderQaAndCost(); });
  document.getElementById('btn-csv-issue')?.addEventListener('click', () => { csvText = ISSUE_CSV_SAMPLE; if (csvIn) csvIn.value = csvText; renderCsv(); renderQaAndCost(); });
  document.getElementById('csv-file')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    csvText = await f.text();
    if (csvIn) csvIn.value = csvText;
    renderCsv();
    renderQaAndCost();
  });
  document.getElementById('btn-export-csv')?.addEventListener('click', (e) => {
    if (!requireProOrPrompt(e.currentTarget)) return;
    downloadFile('print-routing-safe.csv', exportSafeCsv(csvAudit), 'text/csv;charset=utf-8');
  });

  document.getElementById('in-paper-mm')?.addEventListener('change', (e) => { state.paperMm = Number(e.target.value) || 80; renderAll(); });
  document.getElementById('in-orders')?.addEventListener('change', (e) => { state.monthlyOrders = Math.max(0, Number(e.target.value) || 0); renderAll(); });
  document.getElementById('in-roll-m')?.addEventListener('change', (e) => { state.rollMeters = Math.max(5, Number(e.target.value) || 80); renderAll(); });
  document.getElementById('in-hide-prices')?.addEventListener('change', (e) => { state.hidePrices = e.target.checked; renderAll(); });
  document.getElementById('in-notice')?.addEventListener('change', (e) => { includeNotice = e.target.checked; renderAll(); });
  document.getElementById('in-store-name')?.addEventListener('input', (e) => { state.storeName = e.target.value; renderAll(); });

  document.getElementById('btn-copy-html')?.addEventListener('click', async (e) => {
    if (!requireProOrPrompt(e.currentTarget)) return;
    await navigator.clipboard.writeText(renderPrintSlipHtml(state, includeNotice));
    e.currentTarget.textContent = IS_ZH ? '已复制 HTML' : 'Copied HTML';
    setTimeout(() => { e.currentTarget.textContent = IS_ZH ? '复制 @page 打印单' : 'Copy @page Slip HTML'; }, 1600);
  });
  document.getElementById('btn-download-json')?.addEventListener('click', (e) => {
    if (!requireProOrPrompt(e.currentTarget)) return;
    const redacted = {
      storeName: state.storeName,
      paperMm: state.paperMm,
      hidePrices: state.hidePrices,
      items: state.items.map((it) => ({ sku: it.sku, title: it.title, station: it.station, qty: it.qty, copies: it.copies })),
    };
    downloadFile('print-slip-spec.json', JSON.stringify(redacted, null, 2), 'application/json');
  });
  document.getElementById('btn-create-share')?.addEventListener('click', async (e) => {
    if (!requireProOrPrompt(e.currentTarget)) return;
    const ev = evaluateSlipLayout(state);
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { Authorization: `Bearer ${account.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: state.storeName,
        teamLabel: IS_ZH ? '打印工位配置' : 'Print Station Ops',
        payload: {
          paperMm: state.paperMm,
          cols: ev.cols,
          rollsPerMonth: ev.rollsPerMonth,
          verdict: ev.verdict,
          items: state.items.map((it) => ({ sku: it.sku, title: it.title, station: it.station, copies: it.copies })),
        },
      }),
    });
    const data = await res.json().catch(() => null);
    const out = document.getElementById('share-output');
    if (out && res.ok && data?.shareUrl) {
      out.innerHTML = `<a href="${escapeHtml(data.shareUrl)}" target="_blank" rel="noopener">${escapeHtml(data.shareUrl)}</a>`;
    } else if (out) {
      out.textContent = IS_ZH ? '创建失败，请先确认登录状态。' : 'Could not create link. Please sign in first.';
    }
  });

  renderAll();
  account = await fetchAccountState();
  const tierEl = document.getElementById('tier-badge');
  const gateBanner = document.getElementById('pro-banner');
  if (tierEl) tierEl.textContent = account.pro ? (IS_ZH ? 'Pro · 5,000 行' : 'Pro · 5,000 rows') : (IS_ZH ? '免费 · 20 行上限' : 'Free · 20-row cap');
  if (gateBanner && account.pro) gateBanner.hidden = true;
  if (account.signedIn) {
    const loginBtn = document.getElementById('top-login');
    if (loginBtn) loginBtn.textContent = IS_ZH ? '已登录' : 'Account';
  }
  renderCsv();
}

document.addEventListener('DOMContentLoaded', init);
