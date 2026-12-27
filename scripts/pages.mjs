/**
 * SlipPrintBench 页面渲染模板：真实比例热敏小票校样台首页、四页签工作台、定价页、双语指南页与 90 天脱敏简报页。
 * 配色：工业灰泥白（#F3F3EF）+ 印坊炭黑（#1A1D1A）+ 深森林墨绿（#14532D）+ 暖黄铜（#A16207）。无紫色、无左侧彩条、无嵌套卡片边框。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';
import { escapeHtml, buildCostMatrix } from '../src/calculations.js';

const CSS = `
:root{
  --bg:#F3F3EF;
  --surface:#FAF9F6;
  --ticket:#FFFDF7;
  --tint:#E6E7E1;
  --tint-green:#E2EEE5;
  --ink:#1A1D1A;
  --ink-2:#404740;
  --ink-3:#616961;
  --forest:#14532D;
  --forest-dark:#0F3F22;
  --brass:#A16207;
  --brass-soft:#FEF3C7;
  --line:#CECFC7;
  --ok:#166534;
  --ok-soft:#E2EFE5;
  --err:#991B1B;
  --err-soft:#FDECEC;
  --sans:system-ui,-apple-system,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
}
*{box-sizing:border-box}
html,body{overflow-x:clip;margin:0;background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-style:normal}
a{color:var(--forest);text-decoration:none}
a:hover{text-decoration:underline}
.sp-wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.sp-nav{background:var(--surface);border-bottom:1px solid var(--line)}
.sp-nav-in{max-width:1180px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.sp-brand{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:800;font-size:17px;letter-spacing:-.02em}
.sp-brand:hover{text-decoration:none}
.sp-brand img{width:30px;height:30px;border-radius:6px;display:block}
.sp-links{display:flex;align-items:center;gap:18px;font-size:14px;font-weight:600}
.sp-links a{color:var(--ink-2)}
.sp-links a:hover{color:var(--ink);text-decoration:none}
.sp-nav-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:100%}
.sp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:0 15px;border-radius:6px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;white-space:nowrap}
.sp-btn:hover{background:var(--tint);text-decoration:none}
.sp-btn-primary{background:var(--forest);color:#FAF9F6;border-color:var(--forest)}
.sp-btn-primary:hover{background:var(--forest-dark);border-color:var(--forest-dark)}
.sp-btn-ink{background:var(--ink);color:#FAF9F6;border-color:var(--ink)}
.sp-btn-ink:hover{background:#2A2E2A;border-color:#2A2E2A}
.sp-btn-sm{min-height:32px;padding:0 11px;font-size:13px}
.sp-pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;background:var(--tint);color:var(--ink-2);white-space:nowrap}
.sp-pill-ok{background:var(--ok-soft);color:var(--ok)}
.sp-pill-no{background:var(--err-soft);color:var(--err)}
.sp-pill-warn{background:var(--brass-soft);color:var(--brass)}
.sp-hero-head{padding:28px 0 18px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap}
.sp-hero-copy{max-width:700px;min-width:0}
.sp-eyebrow{display:inline-block;padding:4px 11px;border-radius:999px;background:var(--tint-green);color:var(--forest);font-size:12px;font-weight:700;margin-bottom:10px}
.sp-hero-head h1{margin:0 0 8px;font-size:clamp(26px,3.6vw,38px);line-height:1.12;letter-spacing:-.03em;font-weight:800;overflow-wrap:anywhere}
.sp-lead{margin:0 0 14px;color:var(--ink-2);font-size:15.5px;line-height:1.56}
.sp-presets{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.sp-chip{min-height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.sp-chip.is-active{background:var(--ink);border-color:var(--ink);color:#FAF9F6}
.sp-ctas{display:flex;gap:10px;flex-wrap:wrap}
.sp-stage{display:grid;grid-template-columns:minmax(0,0.88fr) minmax(0,1.12fr);gap:20px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:22px;align-items:start}
.sp-stage-left{background:var(--tint);border-radius:8px;padding:20px;display:flex;justify-content:center;overflow-x:auto}
.sp-ticket{width:100%;background:var(--ticket);color:var(--ink);font-family:var(--mono);font-size:12px;line-height:1.42;padding:12px 14px;box-shadow:0 3px 10px rgba(26,29,26,.09);position:relative}
.sp-ticket-compact{max-width:100%;margin-top:12px;font-size:11.5px}
.sp-tear{border-top:2px dashed #B5B8AF;margin-bottom:10px}
.sp-tear-b{border-top:2px dashed #B5B8AF;margin-top:10px;margin-bottom:0}
.sp-ticket-head{text-align:center;margin-bottom:8px}
.sp-ticket-head strong{display:block;font-size:13.5px;letter-spacing:.01em}
.sp-ticket-head div{font-size:11px;color:var(--ink-3)}
.sp-rule{border-top:1px dashed #B5B8AF;margin:8px 0}
.sp-titem{margin-bottom:6px}
.sp-trow{display:flex;justify-content:space-between;gap:8px}
.sp-trow.is-over{color:var(--brass);font-weight:700}
.sp-tmeta{font-size:10.5px;color:var(--ink-3)}
.sp-tfoot{font-weight:800;font-size:13px}
.sp-tnote{margin-top:6px;font-size:11px;color:var(--ink-2)}
.sp-sheet{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:20px;min-width:0;max-width:100%}
.sp-sheet-flush{border:none;box-shadow:0 1px 4px rgba(26,29,26,.08)}
.sp-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.sp-sheet-title{font-weight:800;font-size:15.5px;color:var(--ink)}
.sp-controls-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.sp-mm-group{display:flex;gap:6px;flex-wrap:wrap}
.sp-tp{min-height:32px;padding:0 10px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--ink-2);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}
.sp-tp.is-on{background:var(--forest);border-color:var(--forest);color:#FAF9F6}
.sp-toggle{font-size:13px;color:var(--ink-2);display:flex;align-items:center;gap:6px;cursor:pointer}
.sp-kpi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.sp-ls{background:var(--tint);border-radius:8px;padding:11px 12px;min-width:0}
.sp-ls.is-warn{background:var(--brass-soft)}
.sp-ls-l{display:block;font-size:11px;font-weight:700;letter-spacing:.03em;color:var(--ink-3)}
.sp-ls-v{display:block;font-family:var(--mono);font-size:20px;font-weight:800;color:var(--ink);margin:2px 0;overflow-wrap:anywhere}
.sp-ls.is-warn .sp-ls-v{color:var(--brass)}
.sp-ls-s{display:block;font-size:12px;color:var(--ink-2)}
.sp-st-pills{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.sp-note-line{margin:0;font-size:12.5px;color:var(--ink-3)}
.sp-sec{padding:36px 0}
.sp-sec h2{margin:0 0 8px;font-size:24px;letter-spacing:-.02em;font-weight:800}
.sp-sec-sub{margin:0 0 20px;color:var(--ink-2)}
.sp-cards-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.sp-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:20px;min-width:0}
.sp-card h3{margin:0 0 8px;font-size:16px;font-weight:800}
.sp-card p{margin:0;color:var(--ink-2);font-size:14px}
.sp-savings-strip{background:var(--forest);color:#FAF9F6;border-radius:10px;padding:22px 24px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
.sp-savings-strip strong{font-size:20px}
.sp-savings-strip p{margin:4px 0 0;color:#DCECE0;font-size:14px}
.sp-guides-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.sp-guide-item{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:16px;min-width:0}
.sp-guide-item h3{margin:0 0 6px;font-size:15.5px}
.sp-guide-item p{margin:0;color:var(--ink-2);font-size:13.5px}
.sp-studio-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:26px 0 14px}
.sp-studio-head h1{margin:0;font-size:26px;letter-spacing:-.02em;overflow-wrap:anywhere}
.sp-tabs{display:flex;gap:8px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:20px}
.sp-tab{min-height:38px;padding:0 14px;border-radius:6px;border:none;background:var(--tint);color:var(--ink-2);font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.sp-tab.is-active{background:var(--ink);color:#FAF9F6}
.sp-panel-grid{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,0.78fr);gap:18px}
.sp-form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:12px}
.sp-field label{display:block;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.sp-field input,.sp-field select,.sp-textarea{width:100%;min-height:38px;padding:7px 10px;border:1px solid var(--line);border-radius:6px;background:#FAF9F6;color:var(--ink);font:inherit;font-size:14px}
.sp-cell-in{width:100%;min-width:140px;min-height:32px;padding:4px 7px;border:1px solid var(--line);border-radius:5px;background:#FAF9F6;color:var(--ink);font:inherit;font-size:13px}
.sp-cell-sel{min-height:32px;padding:4px 6px;border:1px solid var(--line);border-radius:5px;background:#FAF9F6;color:var(--ink);font:inherit;font-size:12.5px}
.sp-mini{width:56px;min-height:32px;padding:4px 6px;border:1px solid var(--line);border-radius:5px;font-family:var(--mono);font-size:13px;text-align:right;background:#FAF9F6;color:var(--ink)}
.sp-kpi-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px}
.sp-kpi-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
.sp-kpi{background:var(--tint);border-radius:8px;padding:10px 12px;min-width:0}
.sp-kpi-lbl{font-size:11px;font-weight:700;color:var(--ink-3);text-transform:uppercase;letter-spacing:.03em}
.sp-kpi-val{font-family:var(--mono);font-size:18px;font-weight:800;color:var(--ink);margin-top:2px;overflow-wrap:anywhere}
.sp-kpi-accent{color:var(--forest)}
.sp-table-wrap{width:100%;max-width:100%;overflow-x:auto}
table.sp-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
table.sp-tbl th,table.sp-tbl td{padding:8px 7px;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}
table.sp-tbl th{font-size:11px;text-transform:uppercase;letter-spacing:.03em;color:var(--ink-3);background:var(--tint);font-weight:700;white-space:nowrap}
.sp-num{font-family:var(--mono);text-align:right;white-space:nowrap}
.sp-cost-best{background:var(--tint-green)}
.sp-check-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;background:var(--tint);border-radius:7px;margin-bottom:8px}
.sp-code{font-family:var(--mono);font-size:12px;font-weight:800;color:var(--forest);min-width:44px}
.sp-check-lbl{flex:1;font-size:13.5px;color:var(--ink)}
.sp-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;align-items:center}
.sp-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:8px;background:var(--tint-green);color:var(--forest-dark);font-size:13.5px;margin-bottom:14px}
.sp-preview-box{background:var(--tint);border-radius:8px;padding:18px;margin:14px 0;overflow-x:auto}
.sp-textarea{font-family:var(--mono);font-size:12.5px;min-height:140px;resize:vertical}
.sp-article{max-width:780px;margin:0 auto;padding:30px 0 44px}
.sp-article h1{margin:0 0 12px;font-size:clamp(25px,3.4vw,34px);line-height:1.18;letter-spacing:-.02em}
.sp-article h2{margin:28px 0 10px;font-size:21px;line-height:1.3}
.sp-article p,.sp-article li{color:var(--ink-2);font-size:15.5px;line-height:1.72}
.sp-article table{width:100%;border-collapse:collapse;margin:14px 0 18px;font-size:13.5px;display:block;overflow-x:auto}
.sp-article th,.sp-article td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.sp-article th{background:var(--tint);color:var(--ink);font-weight:700;white-space:nowrap}
.sp-article code{background:var(--tint);padding:1px 5px;border-radius:4px;font-family:var(--mono);font-size:13px;color:var(--forest-dark)}
.sp-faq details{border-bottom:1px solid var(--line);padding:12px 0}
.sp-faq summary{font-weight:700;cursor:pointer;color:var(--ink)}
.sp-faq p{margin:8px 0 0;font-size:14.5px}
.sp-pricing-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;max-width:860px;margin:20px auto 34px}
.sp-price-big{font-family:var(--mono);font-size:38px;font-weight:800;color:var(--forest);margin:8px 0}
.sp-foot{border-top:1px solid var(--line);background:var(--surface);padding:26px 0;margin-top:40px;font-size:13px;color:var(--ink-3)}
.sp-foot-in{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.sp-foot-links{display:flex;gap:16px;flex-wrap:wrap}
@media(max-width:900px){
  .sp-stage,.sp-panel-grid,.sp-cards-3,.sp-guides-list,.sp-pricing-grid{grid-template-columns:minmax(0,1fr)}
  .sp-kpi-4,.sp-form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:520px){
  .sp-kpi-grid,.sp-kpi-2,.sp-kpi-4,.sp-form-grid{grid-template-columns:minmax(0,1fr)}
  .sp-links{display:none}
}
`;

function layout({ lang, title, desc, path, body, scripts = [], ldJson = null, noindex = false }) {
  const isZh = lang === 'zh';
  const altPath = isZh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const canonical = `${SITE.origin}${path}`;
  const altUrl = `${SITE.origin}${altPath}`;
  const base = isZh ? '/zh' : '';
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="${isZh ? 'zh-CN' : 'en'}" href="${canonical}">
<link rel="alternate" hreflang="${isZh ? 'en' : 'zh-CN'}" href="${altUrl}">`}
<link rel="icon" href="/assets/favicon-64.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${CSS}</style>
${ldJson ? `<script type="application/ld+json">${JSON.stringify(ldJson)}</script>` : ''}
</head>
<body>
<header class="sp-nav">
  <div class="sp-nav-in">
    <a class="sp-brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="SlipPrintBench" width="30" height="30"><span>SlipPrintBench</span></a>
    <nav class="sp-links" aria-label="Primary">
      <a href="${base}/app">${isZh ? '工作台' : 'Workbench'}</a>
      <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
      <a href="${base}/pricing">${isZh ? '定价 ($19)' : 'Pricing ($19)'}</a>
    </nav>
    <div class="sp-nav-actions">
      <a class="sp-btn sp-btn-sm" href="${altPath}">${isZh ? 'EN' : '中文'}</a>
      <button class="sp-btn sp-btn-sm" id="top-login" type="button">${isZh ? '登录' : 'Sign in'}</button>
      <a class="sp-btn sp-btn-ink sp-btn-sm" href="${base}/app">${isZh ? '打开工具' : 'Open App'}</a>
    </div>
  </div>
</header>
<main>${body}</main>
<footer class="sp-foot">
  <div class="sp-wrap sp-foot-in">
    <span>© 2026 SlipPrintBench · ${isZh ? '仅作热敏小票排版、分单路由与纸卷预算参考，不构成法定税控发票合规意见。' : 'Thermal layout, station routing & roll budgeting only — not fiscal tax-invoice compliance.'}</span>
    <div class="sp-foot-links">
      <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
      <a href="${base}/pricing">${isZh ? '定价' : 'Pricing'}</a>
      <a href="${base}/privacy">${isZh ? '隐私' : 'Privacy'}</a>
      <a href="${base}/terms">${isZh ? '条款' : 'Terms'}</a>
      <a href="mailto:${SITE.email}">${SITE.email}</a>
    </div>
  </div>
</footer>
<script type="module" src="/src/login.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
</body>
</html>`;
}

export function renderLanding(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `
<div class="sp-wrap">
  <section class="sp-hero-head">
    <div class="sp-hero-copy">
      <span class="sp-eyebrow">${isZh ? '本地浏览器运行 · 无年费 · 一次买断 $19' : 'Browser RAM only · Zero renewals · $19 once'}</span>
      <h1>${isZh ? '开餐与打包前先核清热敏小票折行与分单' : 'Proof thermal tickets and station routing before rush'}</h1>
      <p class="sp-lead">${isZh
        ? '专为外卖后厨、咖啡吧台与发货打包台打造。实时切换 58mm、80mm 与 4×6 英寸纸宽查看折行溢出、礼品隐藏价格与月度纸卷成本。'
        : 'Built for takeout kitchens, coffee bars, and pack benches. Switch 58mm, 80mm, and 4×6" widths live to catch wrap overflows, unrouted stations, and roll budgets.'}</p>
      <div class="sp-presets">
        ${PRESETS.map((p, i) => `<button type="button" class="sp-chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${isZh ? p.labelZh : p.labelEn}</button>`).join('')}
      </div>
    </div>
    <div class="sp-ctas">
      <a class="sp-btn sp-btn-primary" href="${base}/app">${isZh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
      <a class="sp-btn" href="${base}/pricing">${isZh ? '查看 $19 买断' : 'Pricing ($19 once)'}</a>
    </div>
  </section>

  <section class="sp-stage" id="thermal-stage" aria-live="polite"></section>

  <section class="sp-sec">
    <h2>${isZh ? '高峰期前提前拦住三类常见出单故障' : 'Stop three print-floor mistakes before Friday rush'}</h2>
    <p class="sp-sec-sub">${isZh ? '不用浪费一卷热敏纸试错，也不用把门店菜单上传到第三方服务器。' : 'Test menus in milliseconds without burning paper rolls or uploading store spreadsheets.'}</p>
    <div class="sp-cards-3">
      <div class="sp-card">
        <h3>${isZh ? '窄纸折行溢出预警' : 'Column wrap overflows'}</h3>
        <p>${isZh ? '按真实 32 / 48 / 64 等宽字符列数模拟折行，提前发现会遮挡过敏或去冰备注的超长菜名。' : 'Model real 32, 48, and 64 monospace column widths to flag long titles that push prep modifiers off the tear line.'}</p>
      </div>
      <div class="sp-card">
        <h3>${isZh ? '多工位分单与纸卷预算' : 'Station routing & roll math'}</h3>
        <p>${isZh ? '一键检查六类标准工位拼写错误与重复份数，并按 50m/80m/150m 卷长预测月耗卷与年花费。' : 'Catch misspelled station names and runaway copy counts across 5,000 CSV rows while forecasting monthly roll burn.'}</p>
      </div>
      <div class="sp-card">
        <h3>${isZh ? '低于 2 KB @page 打印单' : 'Zero-JS @page slips'}</h3>
        <p>${isZh ? '导出精简纯 HTML 热敏装箱单，内置毫米级纸张规则与礼品隐藏价格模式，零外部脚本依赖。' : 'Export <2 KB static HTML slips with explicit CSS @page dimensions and one-click gift price suppression.'}</p>
      </div>
    </div>
  </section>

  <section class="sp-sec">
    <div class="sp-savings-strip">
      <div>
        <strong>${isZh ? '10 家门店三年对比：一次买断 $19，最高省下 $5,921' : 'Save up to $5,921 over 3 years across 10 stores'}</strong>
        <p>${isZh ? 'Automatic Order Printing ($119/年) 与 Print Invoices ($79/年) 合计每站每年 $198。测试排样与表格核查统一用 $19 买断工具更省预算。' : 'Automatic Order Printing ($119/yr) + Print Invoices ($79/yr) totals $198/site/yr. Run QA & layout checks on one $19 bench.'}</p>
      </div>
      <a class="sp-btn" href="${base}/pricing">${isZh ? '查看费用明细' : 'See 3-Year Matrix'}</a>
    </div>
  </section>

  <section class="sp-sec">
    <h2>${isZh ? '热敏小票与打印分单实操指南' : 'Thermal printing & routing guides'}</h2>
    <p class="sp-sec-sub">${isZh ? '覆盖纸宽列数、多工位纸卷预算、@page 模板、三年费用对比与 5,000 行 CSV 审核。' : 'In-depth guides covering 58mm vs 80mm widths, station budgets, @page slips, 3-year costs, and bulk CSV QA.'}</p>
    <div class="sp-guides-list">
      ${guides.map((g) => `<a class="sp-guide-item" href="${base}/guides/${g.slug}"><h3>${escapeHtml(isZh ? g.titleZh : g.titleEn)}</h3><p>${escapeHtml(isZh ? g.descZh : g.descEn)}</p></a>`).join('')}
    </div>
  </section>
</div>`;
  return layout({
    lang,
    title: isZh ? 'SlipPrintBench — 热敏小票折行校验与多工位打印分单工作台' : 'SlipPrintBench — Thermal Ticket Wrap & Station Routing Workbench',
    desc: isZh
      ? '在浏览器本地模拟 58mm、80mm 与 4×6 英寸热敏小票折行、核查多工位分单与纸卷成本，审核 5,000 行表格并导出低于 2 KB 零脚本打印单。'
      : 'Proof 58mm, 80mm, and 4x6 thermal tickets locally, check station routing, forecast roll costs, and audit 5,000 CSV rows.',
    path: isZh ? '/zh' : '/',
    body,
    scripts: ['/src/landing.js'],
  });
}

export function renderApp(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `
<div class="sp-wrap">
  <div class="sp-studio-head">
    <h1>${isZh ? '热敏小票排样与分单工作台' : 'Thermal Slip & Routing Workbench'}</h1>
    <div class="sp-nav-actions">
      <span class="sp-pill sp-pill-warn" id="tier-badge">${isZh ? '免费 · 20 行上限' : 'Free · 20-row cap'}</span>
      <button type="button" class="sp-btn sp-btn-sm" data-google-signin>${isZh ? '登录' : 'Sign in'}</button>
    </div>
  </div>
  <div class="sp-tabs">
    <button type="button" class="sp-tab is-active" data-tab="sim">${isZh ? '1. 排样与纸卷' : '1. Layout & Rolls'}</button>
    <button type="button" class="sp-tab" data-tab="qa">${isZh ? '2. SP01–SP10 与成本' : '2. SP01–SP10 & Cost'}</button>
    <button type="button" class="sp-tab" data-tab="csv">${isZh ? '3. 打印路由表' : '3. Routing CSV'}</button>
    <button type="button" class="sp-tab" data-tab="card">${isZh ? '4. @page 打印单' : '4. @page Slip & Share'}</button>
  </div>

  <section data-panel="sim">
    <div class="sp-presets">
      ${PRESETS.map((p, i) => `<button type="button" class="sp-chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${isZh ? p.labelZh : p.labelEn}</button>`).join('')}
    </div>
    <div class="sp-panel-grid">
      <div class="sp-sheet">
        <div class="sp-sheet-head"><span class="sp-sheet-title">${isZh ? '可编辑小票条目与工位' : 'Editable Slip Lines & Stations'}</span></div>
        <div class="sp-form-grid">
          <div class="sp-field"><label for="in-store-name">${isZh ? '门店名称' : 'Store Name'}</label><input id="in-store-name" type="text" value="${escapeHtml(PRESETS[0].storeName)}"></div>
          <div class="sp-field"><label for="in-paper-mm">${isZh ? '纸张宽度' : 'Paper Width'}</label><select id="in-paper-mm"><option value="58">58mm (32 col)</option><option value="80" selected>80mm (48 col)</option><option value="102">4×6" / 102mm (64 col)</option></select></div>
          <div class="sp-field"><label for="in-orders">${isZh ? '月订单量' : 'Monthly Orders'}</label><input id="in-orders" type="number" step="50" value="1400"></div>
        </div>
        <div class="sp-toolbar">
          <div class="sp-field" style="width:120px"><label for="in-roll-m">${isZh ? '卷长 (米)' : 'Roll (m)'}</label><input id="in-roll-m" type="number" step="10" value="80"></div>
          <label class="sp-toggle" style="margin-top:18px"><input type="checkbox" id="in-hide-prices"> ${isZh ? '隐藏价格（礼品单）' : 'Hide prices (gift slip)'}</label>
          <label class="sp-toggle" style="margin-top:18px"><input type="checkbox" id="in-notice" checked> ${isZh ? '附加非税控发票说明' : 'Attach non-fiscal notice'}</label>
        </div>
        <div class="sp-table-wrap">
          <table class="sp-tbl">
            <thead><tr><th>${isZh ? '品名简称' : 'Item Alias'}</th><th>${isZh ? '工位' : 'Station'}</th><th class="sp-num">${isZh ? '数量' : 'Qty'}</th><th class="sp-num">${isZh ? '份数' : 'Copy'}</th><th class="sp-num">${isZh ? '折行' : 'Wrap'}</th></tr></thead>
            <tbody id="items-tbody"></tbody>
          </table>
        </div>
      </div>
      <div class="sp-sheet" id="summary-panel"></div>
    </div>
  </section>

  <section data-panel="qa" hidden>
    <div class="sp-sheet" style="margin-bottom:18px">
      <div class="sp-sheet-head"><span class="sp-sheet-title">${isZh ? 'SP01–SP10 排版与分单核查项' : 'SP01–SP10 Print Checks'}</span><span class="sp-pill sp-pill-ok" id="qa-badge">10/10</span></div>
      <div id="qa-list"></div>
    </div>
    <div class="sp-sheet">
      <div class="sp-sheet-head"><span class="sp-sheet-title">${isZh ? '4×4 三年插件费用对比' : '4×4 Three-Year Plugin Cost Matrix'}</span></div>
      <div class="sp-table-wrap">
        <table class="sp-tbl">
          <thead><tr><th>${isZh ? '工具' : 'Tool'}</th><th>${isZh ? '计费方式' : 'Billing'}</th><th class="sp-num">1 ${isZh ? '站' : 'Site'}</th><th class="sp-num">3 ${isZh ? '站' : 'Sites'}</th><th class="sp-num">5 ${isZh ? '站' : 'Sites'}</th><th class="sp-num">10 ${isZh ? '站' : 'Sites'}</th></tr></thead>
          <tbody id="cost-tbody"></tbody>
        </table>
      </div>
    </div>
  </section>

  <section data-panel="csv" hidden>
    <div class="sp-sheet">
      <div class="sp-sheet-head">
        <span class="sp-sheet-title">${isZh ? '批量打印路由 CSV 审核（最多 5,000 行）' : 'Bulk Print-Station CSV Audit (up to 5,000 rows)'}</span>
        <button type="button" class="sp-btn sp-btn-primary sp-btn-sm" id="btn-export-csv">${isZh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <div class="sp-toolbar">
        <label class="sp-btn sp-btn-sm" for="csv-file">${isZh ? '上传本地 CSV' : 'Upload Local CSV'}</label>
        <input id="csv-file" type="file" accept=".csv,text/csv" hidden>
        <button type="button" class="sp-btn sp-btn-sm" id="btn-csv-clean">${isZh ? '载入干净示例' : 'Load Clean Sample'}</button>
        <button type="button" class="sp-btn sp-btn-sm" id="btn-csv-issue">${isZh ? '载入异常演示' : 'Load Issue Demo'}</button>
      </div>
      <textarea id="csv-input" class="sp-textarea" spellcheck="false" aria-label="CSV input"></textarea>
      <div class="sp-kpi-4" id="csv-stats"></div>
      <div class="sp-table-wrap">
        <table class="sp-tbl">
          <thead><tr><th>#</th><th>SKU</th><th>${isZh ? '工位' : 'Station'}</th><th class="sp-num">MM</th><th class="sp-num">${isZh ? '份' : 'Copy'}</th><th>${isZh ? '标记' : 'Flags'}</th></tr></thead>
          <tbody id="csv-tbody"></tbody>
        </table>
      </div>
    </div>
  </section>

  <section data-panel="card" hidden>
    <div class="sp-sheet sp-sheet-flush">
      <div class="sp-sheet-head"><span class="sp-sheet-title">${isZh ? '零脚本 @page HTML 打印单' : 'Zero-JS @page HTML Print Slip'}</span><span class="sp-pill sp-pill-ok" id="card-bytes">0 B</span></div>
      <div class="sp-banner" id="pro-banner">
        <span>${isZh ? '预览已免费开放。一次买断 $19（WELCOME25 实付 $14.25）解锁模板复制、5,000 行导出与 90 天只读简报。' : 'Preview unlocked. Pay $19 once ($14.25 w/ WELCOME25) for HTML copy, 5,000-row exports & 90-day brief links.'}</span>
        <button type="button" class="sp-btn sp-btn-primary sp-btn-sm" data-checkout-pro>${isZh ? '升级 Pro ($19)' : 'Buy Pro ($19)'}</button>
      </div>
      <div class="sp-preview-box" id="card-preview"></div>
      <textarea id="card-code" class="sp-textarea" readonly aria-label="Generated HTML snippet"></textarea>
      <div class="sp-toolbar" style="margin-top:12px">
        <button type="button" class="sp-btn sp-btn-ink" id="btn-copy-html">${isZh ? '复制 @page 打印单' : 'Copy @page Slip HTML'}</button>
        <button type="button" class="sp-btn" id="btn-download-json">${isZh ? '下载脱敏 JSON' : 'Download JSON'}</button>
        <button type="button" class="sp-btn" id="btn-create-share">${isZh ? '生成 90 天简报链接' : 'Create 90-Day Share'}</button>
      </div>
      <div id="share-output" style="font-size:13.5px;word-break:break-all"></div>
      <p class="sp-note-line" style="margin-top:10px">${isZh ? '仅作备餐与打包排版参考，不代表法定税控发票。' : 'Kitchen/packing layout only — not a statutory tax invoice.'} <a href="${base}/guides/zero-js-html-css-at-page-packing-slip-under-2kb-guide">${isZh ? '阅读 @page 模板指南' : 'Read @page guide'}</a></p>
    </div>
  </section>
</div>`;
  return layout({
    lang,
    title: isZh ? '工作台 — SlipPrintBench 热敏小票排样与分单审核' : 'Workbench — SlipPrintBench Thermal Slip & Routing Audit',
    desc: isZh
      ? '在线编辑热敏小票与工位路由、测算纸卷用量、审核 5,000 行 CSV 并导出低于 2 KB 零脚本 @page HTML 装箱单。'
      : 'Edit thermal slip layouts, forecast paper rolls, audit 5,000 routing CSV rows, and export <2 KB @page HTML slips.',
    path: `${base}/app`,
    body,
    scripts: ['/src/studio.js'],
  });
}

export function renderPricing(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const matrix = buildCostMatrix();
  const body = `
<div class="sp-wrap" style="padding:36px 20px">
  <div style="text-align:center;max-width:640px;margin:0 auto 24px">
    <span class="sp-eyebrow">${isZh ? '一次买断 · 不按门店续费' : 'One-time unlock · Zero annual renewals'}</span>
    <h1 style="margin:0 0 10px;font-size:34px;letter-spacing:-.03em">${isZh ? '一份低价工具管好所有门店打印排样' : 'Simple pricing for every kitchen and dock'}</h1>
    <p class="sp-lead" style="margin:0">${isZh ? '结算输入 WELCOME25 立减 25%，实付 $14.25。' : 'Apply promo code WELCOME25 at checkout for 25% off ($14.25 total).'}</p>
  </div>
  <div class="sp-pricing-grid">
    <div class="sp-card">
      <h3>${isZh ? '免费预览版' : 'Free Tier'}</h3>
      <div class="sp-price-big">$0</div>
      <p>${isZh ? '全部三套预设、实时热敏票预览、SP01–SP10 核查与最多 20 行路由表检查。' : 'All 3 presets, live thermal preview, SP01–SP10 QA, and up to 20 CSV rows per pass.'}</p>
      <div style="margin-top:16px"><a class="sp-btn" href="${base}/app">${isZh ? '立即免费使用' : 'Launch Free Workbench'}</a></div>
    </div>
    <div class="sp-card" style="border-color:var(--forest)">
      <h3>${isZh ? 'SlipPrintBench 专业版' : 'SlipPrintBench Pro'}</h3>
      <div class="sp-price-big">$19 <span style="font-size:14px;font-weight:600;color:var(--ink-3)">${isZh ? '一次买断' : 'one-time'}</span></div>
      <p>${isZh ? '解锁 5,000 行本地审核、安全 UTF-8 CSV 导出、@page 打印单复制、脱敏 JSON 与 90 天简报链接。' : 'Unlocks 5,000-row local audits, safe UTF-8 CSV export, @page HTML copy, redacted JSON & 90-day brief links.'}</p>
      <div class="sp-toolbar" style="margin-top:16px">
        <button type="button" class="sp-btn sp-btn-primary" data-checkout-pro>${isZh ? '升级专业版 ($19)' : 'Buy Pro ($19 once)'}</button>
        <button type="button" class="sp-btn" data-google-signin>${isZh ? 'Google 登录' : 'Google sign-in'}</button>
      </div>
    </div>
  </div>
  <div class="sp-sheet" style="max-width:860px;margin:0 auto">
    <h2 style="margin:0 0 12px;font-size:20px">${isZh ? '三年累计软件成本对比' : '3-Year Cumulative Software Cost'}</h2>
    <div class="sp-table-wrap">
      <table class="sp-tbl">
        <thead><tr><th>${isZh ? '工具' : 'Tool'}</th><th>${isZh ? '计费方式' : 'Billing'}</th><th class="sp-num">1 ${isZh ? '站' : 'Site'}</th><th class="sp-num">3 ${isZh ? '站' : 'Sites'}</th><th class="sp-num">5 ${isZh ? '站' : 'Sites'}</th><th class="sp-num">10 ${isZh ? '站' : 'Sites'}</th></tr></thead>
        <tbody>${matrix.map((r) => `<tr class="${r.isSelf ? 'sp-cost-best' : ''}"><td><strong>${escapeHtml(r.name)}</strong></td><td>${escapeHtml(r.billing)}</td>${r.totals.map((v) => `<td class="sp-num">$${v.toLocaleString()}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</div>`;
  return layout({
    lang,
    title: isZh ? '定价 ($19 一次买断) — SlipPrintBench' : 'Pricing ($19 One-Time) — SlipPrintBench',
    desc: isZh
      ? 'SlipPrintBench 一次买断 $19，叠加 WELCOME25 实付 $14.25，对比按年打印扩展三年最高省 $5,921。'
      : 'Unlock SlipPrintBench Pro for $19 one-time ($14.25 with WELCOME25) and compare 3-year costs across 1 to 10 stores.',
    path: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `
<div class="sp-wrap" style="padding:36px 20px">
  <h1 style="margin:0 0 10px;font-size:32px">${isZh ? '热敏小票与打印分单实操指南' : 'Thermal Printing & Routing Guides'}</h1>
  <p class="sp-lead">${isZh ? '五篇双语指南，覆盖 58/80mm 列宽折行、工位与纸卷预算、@page 模板、三年费用与 5,000 行 CSV 审核。' : 'Five bilingual guides covering 58/80mm wrapping, station budgets, @page templates, 3-year licensing, and CSV QA.'}</p>
  <div class="sp-guides-list">
    ${guides.map((g) => `<a class="sp-guide-item" href="${base}/guides/${g.slug}"><h3>${escapeHtml(isZh ? g.titleZh : g.titleEn)}</h3><p>${escapeHtml(isZh ? g.descZh : g.descEn)}</p></a>`).join('')}
  </div>
</div>`;
  return layout({
    lang,
    title: isZh ? '实操指南 — SlipPrintBench' : 'Guides — SlipPrintBench',
    desc: isZh ? '热敏小票列宽折行、工位分单与装箱单模板双语指南。' : 'Bilingual guides for thermal ticket layout, station routing, and @page packing slips.',
    path: `${base}/guides`,
    body,
  });
}

export function renderGuide(lang, guide) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const title = isZh ? guide.titleZh : guide.titleEn;
  const desc = isZh ? guide.descZh : guide.descEn;
  const html = isZh ? guide.htmlZh : guide.htmlEn;
  const faqs = isZh ? guide.faqsZh : guide.faqsEn;
  const ldJson = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: title, description: desc, author: { '@type': 'Organization', name: 'SlipPrintBench' }, datePublished: '2026-12-27' },
      { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  const body = `
<div class="sp-wrap">
  <article class="sp-article">
    <p style="font-size:13px;color:var(--ink-3);margin:0 0 8px"><a href="${base}/guides">${isZh ? '← 返回指南列表' : '← All Guides'}</a></p>
    <h1>${escapeHtml(title)}</h1>
    <p class="sp-lead">${escapeHtml(desc)}</p>
    ${html}
    <h2>${isZh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    <div class="sp-faq">
      ${faqs.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('')}
    </div>
    <div class="sp-savings-strip" style="margin-top:28px">
      <div><strong>${isZh ? '直接在浏览器里排样你的小票和工位表' : 'Proof your own menu & station CSV locally'}</strong><p>${isZh ? '零废纸、实时折行预警、SP01–SP10 与低于 2 KB @page 模板。' : 'Zero wasted rolls, wrap alerts, SP01–SP10 QA & <2 KB @page HTML.'}</p></div>
      <a class="sp-btn" href="${base}/app">${isZh ? '打开工作台 →' : 'Open Workbench →'}</a>
    </div>
  </article>
</div>`;
  return layout({
    lang,
    title: `${title} — SlipPrintBench`,
    desc,
    path: `${base}/guides/${guide.slug}`,
    body,
    ldJson,
  });
}

export function renderLegal(lang, kind) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (isZh ? '隐私政策' : 'Privacy Policy') : (isZh ? '服务条款' : 'Terms of Service');
  const body = `
<div class="sp-wrap"><article class="sp-article">
  <h1>${title}</h1>
  ${isPriv
    ? `<p>${isZh ? 'SlipPrintBench 的全部热敏排版模拟、纸卷预算与最多 5,000 行 CSV 审核均在浏览器本地内存中完成，绝不上传原始门店菜单或客户信息。' : 'All SlipPrintBench wrapping previews, roll math, and 5,000-row CSV audits run strictly inside local browser memory. Raw store files are never uploaded.'}</p>
       <p>${isZh ? '账户登录由 WindSeed 统一管理；创建 90 天只读简报时仅保存账户哈希、随机令牌哈希与脱敏后的排版参数。' : 'Accounts run through WindSeed. When creating a 90-day brief link, we store only SHA-256 hashes plus non-sensitive layout specs.'}</p>`
    : `<p>${isZh ? 'SlipPrintBench 仅作打印排版、工位分单与耗材预算参考，不构成各国法定税控电子发票合规或税务签发意见。' : 'SlipPrintBench provides formatting, routing, and roll-budget estimates only — not fiscal tax-invoice compliance or legal advice.'}</p>
       <p>${isZh ? '专业版为 $19 一次买断（不按门店数续费）。账单疑问请联系 support@windseed.app。' : 'Pro is a $19 one-time unlock with no per-store renewal fees. Contact support@windseed.app for billing help.'}</p>`}
</article></div>`;
  return layout({ lang, title: `${title} — SlipPrintBench`, desc: title, path: `${base}/${kind}`, body });
}

export function renderShareView(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `
<div class="sp-wrap"><article class="sp-article">
  <h1>${isZh ? '90 天只读脱敏打印规格简报' : '90-Day Redacted Print Spec Brief'}</h1>
  <div id="share-body" class="sp-sheet">${isZh ? '正在读取简报内容…' : 'Loading shared brief…'}</div>
  <p style="margin-top:16px;font-size:13px;color:var(--ink-3)">${isZh ? '仅展示纸宽、工位分派与耗卷摘要，不含内部成本或卡号信息。' : 'Shows paper width, station routing, and roll estimates only — no costs or payment data.'}</p>
  <script type="module">
    const host = document.getElementById('share-body');
    const t = new URLSearchParams(location.search).get('t') || '';
    if (!t) { host.textContent = ${JSON.stringify(isZh ? '缺少访问令牌。' : 'Missing brief token.')}; }
    else {
      fetch('/api/shares/view?t=' + encodeURIComponent(t)).then(r => r.json()).then(d => {
        if (!d.ok) { host.textContent = ${JSON.stringify(isZh ? '简报链接无效、已过期或已被撤回。' : 'Brief link is invalid, expired, or revoked.')}; return; }
        const p = d.payload || {};
        const items = (p.items || []).map(it => '<tr><td>' + String(it.sku||'').replace(/</g,'&lt;') + '</td><td>' + String(it.title||'').replace(/</g,'&lt;') + '</td><td>' + String(it.station||'').replace(/</g,'&lt;') + '</td><td class="sp-num">' + Number(it.copies||1) + '</td></tr>').join('');
        host.innerHTML = '<h2 style="margin-top:0">' + String(d.title||'').replace(/</g,'&lt;') + '</h2><p>Paper: ' + Number(p.paperMm||80) + 'mm (' + Number(p.cols||48) + ' col) · Rolls/mo: ' + Number(p.rollsPerMonth||0) + ' · Verdict: ' + String(p.verdict||'') + '</p><div class="sp-table-wrap"><table class="sp-tbl"><thead><tr><th>SKU</th><th>Item</th><th>Station</th><th class="sp-num">Copy</th></tr></thead><tbody>' + items + '</tbody></table></div>';
      }).catch(() => { host.textContent = ${JSON.stringify(isZh ? '暂时无法读取简报。' : 'Could not load brief.')}; });
    }
  </script>
</article></div>`;
  return layout({ lang, title: isZh ? '打印简报 — SlipPrintBench' : 'Print Brief — SlipPrintBench', desc: 'Redacted print spec brief', path: `${base}/share`, body, noindex: true });
}
