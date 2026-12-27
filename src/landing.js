/**
 * SlipPrintBench 首页交互：真实比例热敏小票排样台、纸宽切换（58/80/4×6"）、礼品隐藏价格开关与纸卷成本实时测算。
 */
import { PRESETS } from './presets.js';
import { escapeHtml, evaluateSlipLayout } from './calculations.js';

const IS_ZH = document.documentElement.lang.startsWith('zh');
let activePresetId = PRESETS[0].id;
let activeMm = PRESETS[0].paperMm;
let hidePrices = PRESETS[0].hidePrices;

function getSpec() {
  const base = PRESETS.find((p) => p.id === activePresetId) || PRESETS[0];
  return { ...base, paperMm: activeMm, hidePrices };
}

function renderStage() {
  const host = document.getElementById('thermal-stage');
  if (!host) return;
  const spec = getSpec();
  const ev = evaluateSlipLayout(spec);
  const vCls = ev.verdict === 'SAFE' ? 'sp-pill-ok' : (ev.verdict === 'RISK' ? 'sp-pill-no' : 'sp-pill-warn');
  const vTxt = ev.verdict === 'SAFE' ? (IS_ZH ? '排样正常' : 'SAFE') : (ev.verdict === 'RISK' ? (IS_ZH ? '需修正' : 'RISK') : (IS_ZH ? '折行预警' : 'REVIEW'));
  const wPx = spec.paperMm === 58 ? 250 : (spec.paperMm === 102 ? 360 : 310);

  const linesHtml = ev.renderedItems.map((it) => {
    const lineBody = it.wrappedLines.map((ln, idx) => {
      const right = (!spec.hidePrices && idx === 0) ? `<span>$${it.lineTotal.toFixed(2)}</span>` : '<span></span>';
      return `<div class="sp-trow ${it.isOverflow ? 'is-over' : ''}"><span>${escapeHtml(ln)}</span>${right}</div>`;
    }).join('');
    return `<div class="sp-titem">${lineBody}<div class="sp-tmeta">[${escapeHtml(it.station)}]${it.isOverflow ? (IS_ZH ? ' · 超 2 行折行' : ' · >2 lines wrap') : ''}</div></div>`;
  }).join('');

  host.innerHTML = `
    <div class="sp-stage-left">
      <div class="sp-ticket" style="max-width:${wPx}px">
        <div class="sp-tear"></div>
        <div class="sp-ticket-head">
          <strong>${escapeHtml(spec.storeName)}</strong>
          <div>${escapeHtml(spec.orderRef)} · ${ev.paperMm === 102 ? '4×6"' : `${ev.paperMm}mm`} · ${ev.cols} ${IS_ZH ? '列' : 'col'}</div>
        </div>
        <div class="sp-rule"></div>
        ${linesHtml}
        <div class="sp-rule"></div>
        ${spec.hidePrices ? `<div class="sp-tmeta" style="text-align:center">${IS_ZH ? '礼品单已隐藏金额' : 'GIFT SLIP — PRICES HIDDEN'}</div>` : `<div class="sp-trow sp-tfoot"><span>${IS_ZH ? '小计 TOTAL' : 'TOTAL'}</span><span>$${ev.subtotal.toFixed(2)}</span></div>`}
        ${spec.note ? `<div class="sp-tnote">${escapeHtml(spec.note)}</div>` : ''}
        <div class="sp-tear sp-tear-b"></div>
      </div>
    </div>
    <div class="sp-stage-right">
      <div class="sp-sheet-head">
        <span class="sp-sheet-title">${IS_ZH ? '实时排样与纸卷预算' : 'Live Layout & Roll Forecast'}</span>
        <span class="sp-pill ${vCls}">${vTxt}</span>
      </div>
      <div class="sp-controls-bar">
        <div class="sp-mm-group">
          ${[[58, '58mm · 32'], [80, '80mm · 48'], [102, '4×6" · 64']].map(([mm, lbl]) => `<button type="button" class="sp-tp ${activeMm === mm ? 'is-on' : ''}" data-mm="${mm}">${lbl}</button>`).join('')}
        </div>
        <label class="sp-toggle"><input type="checkbox" id="hero-hide-price" ${hidePrices ? 'checked' : ''}> ${IS_ZH ? '隐藏金额（礼品单）' : 'Hide prices (gift)'}</label>
      </div>
      <div class="sp-kpi-grid">
        <div class="sp-ls"><span class="sp-ls-l">${IS_ZH ? '打印总行数' : 'PRINTED LINES'}</span><strong class="sp-ls-v">${ev.totalLines}</strong><span class="sp-ls-s">${ev.cols} ${IS_ZH ? '字符/行' : 'chars / row'}</span></div>
        <div class="sp-ls ${ev.overflowCount ? 'is-warn' : ''}"><span class="sp-ls-l">${IS_ZH ? '折行溢出' : 'OVERFLOW WRAPS'}</span><strong class="sp-ls-v">${ev.overflowCount}</strong><span class="sp-ls-s">${IS_ZH ? '超 2 行需精简' : '> 2 lines flag'}</span></div>
        <div class="sp-ls"><span class="sp-ls-l">${IS_ZH ? '估算票长' : 'TICKET LENGTH'}</span><strong class="sp-ls-v">${ev.ticketMm} mm</strong><span class="sp-ls-s">${IS_ZH ? '含页头与切刀' : 'w/ header + cut'}</span></div>
        <div class="sp-ls"><span class="sp-ls-l">${IS_ZH ? '月均消耗纸卷' : 'ROLLS / MONTH'}</span><strong class="sp-ls-v">${ev.rollsPerMonth}</strong><span class="sp-ls-s">$${ev.annualPaperUsd.toFixed(0)}/${IS_ZH ? '年' : 'yr'} · ${spec.monthlyOrders} ${IS_ZH ? '单' : 'ord'}</span></div>
      </div>
      <div class="sp-stations">
        <span class="sp-ls-l">${IS_ZH ? '涉及打印工位' : 'ACTIVE PRINT STATIONS'}</span>
        <div class="sp-st-pills">${ev.stationSummary.map((s) => `<span class="sp-pill">${escapeHtml(s.name)} · ${s.count}</span>`).join('')}</div>
      </div>
      <p class="sp-note-line" style="margin-top:12px">${IS_ZH ? '仅作热敏排版与耗材预算参考，不代表税控发票合规。' : 'Thermal layout & supply estimate only — not a fiscal tax invoice.'}</p>
    </div>
  `;

  host.querySelectorAll('[data-mm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMm = Number(btn.dataset.mm);
      renderStage();
    });
  });
  host.querySelector('#hero-hide-price')?.addEventListener('change', (e) => {
    hidePrices = e.target.checked;
    renderStage();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePresetId = btn.dataset.preset;
      const p = PRESETS.find((x) => x.id === activePresetId) || PRESETS[0];
      activeMm = p.paperMm;
      hidePrices = p.hidePrices;
      document.querySelectorAll('[data-preset]').forEach((x) => x.classList.toggle('is-active', x.dataset.preset === activePresetId));
      renderStage();
    });
  });
  renderStage();
});
