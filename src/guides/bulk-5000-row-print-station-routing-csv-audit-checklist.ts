export default {
  slug: 'bulk-5000-row-print-station-routing-csv-audit-checklist',
  titleEn: 'Bulk 5,000-Row Print Station Routing CSV Audit Checklist (2026)',
  titleZh: '5,000 行打印工位路由表 CSV 审核与防错清单（2026）',
  descEn: 'Audit massive thermal print routing spreadsheets locally for wrapped title overflows, unrouted stations, invalid roll widths, excessive copies, duplicate SKUs, blank fields, and formula risks.',
  descZh: '在浏览器本地内存中审核最多 5,000 行打印分单路由表，一次筛出折行超两行、未路由工位、非法纸宽、份数过多、重复货号、缺项与公式风险。',
  htmlEn: `
<p>Checking four cafe drinks by hand takes thirty seconds. Uploading a 4,500-row multi-location restaurant or DTC catalog spreadsheet before Friday service is where sneaky print bugs slip straight into live kitchens: one extra word pushes a drink name to four wrapped lines on 58mm rolls, a typo turns <code>packing</code> into <code>pakcing</code> so gift boxes stop printing entirely, a leftover <code>copies = 9</code> floods the line, or a stray <code>=CMD(...)</code> formula triggers security warnings on back-office laptops.</p>
<p>Before feeding bulk updates into <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> or <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a>, sweep up to 5,000 rows inside local browser RAM with zero uploads.</p>

<h2>Standard Eight-Column Print Routing CSV Schema</h2>
<p>Format spreadsheets strictly per <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV syntax rules</a>. Headers normalize case-insensitively and quoted titles containing commas parse cleanly:</p>
<table>
<thead><tr><th>Column Name</th><th>Expected Type</th><th>Valid Example</th><th>Local Check Performed</th></tr></thead>
<tbody>
<tr><td><code>sku</code></td><td>Unique string</td><td><code>DMP-01</code></td><td>Case-insensitive uniqueness scan</td></tr>
<tr><td><code>title</code></td><td>Short print alias</td><td><code>Crispy Pork Dumplings</code></td><td>Checked vs 2-line wrap budget + formulas</td></tr>
<tr><td><code>category</code></td><td>Group label</td><td><code>hot</code> / <code>drink</code> / <code>gift</code></td><td>Organizes station review batches</td></tr>
<tr><td><code>station</code></td><td>Standard ID</td><td><code>kitchen</code> / <code>bar</code></td><td>Must match 6 active print stations</td></tr>
<tr><td><code>paper_mm</code></td><td>58, 80, or 102</td><td><code>80</code></td><td>Rejects unsupported roll widths</td></tr>
<tr><td><code>copies</code></td><td>Integer 1–5</td><td><code>1</code></td><td>Blocks runaway duplicate copy spikes</td></tr>
<tr><td><code>hide_price</code></td><td><code>yes</code> / <code>no</code></td><td><code>yes</code> (for gifts)</td><td>Tracks gift price suppression policy</td></tr>
<tr><td><code>notes</code></td><td>Optional note</td><td><code>Chili oil side</code></td><td>Scanned for formula risks</td></tr>
</tbody>
</table>

<h2>All Seven Automated Print Routing Row Flags</h2>
<p>Tab 3 flags every defect deterministically so shift and ops leads clear critical drops first:</p>
<table>
<thead><tr><th>Audit Flag</th><th>Severity</th><th>Trigger Condition</th><th>Recommended Fix</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>Critical</td><td>Text starts with <code>= + - @ \t \r</code></td><td>Export Safe CSV with single-quote prefix</td></tr>
<tr><td><code>UNROUTED_STATION</code></td><td>Critical</td><td>Station absent from 6 valid IDs</td><td>Correct spelling or assign active printer</td></tr>
<tr><td><code>INVALID_PAPER_MM</code></td><td>High</td><td><code>paper_mm</code> not 58, 80, or 102</td><td>Switch to standard roll width (58/80/102)</td></tr>
<tr><td><code>DUPLICATE_SKU</code></td><td>High</td><td>Repeated SKU anywhere inside file</td><td>Keep latest valid row and drop old copy</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>High</td><td>Blank SKU, title, station, or number</td><td>Fill required values or remove blank lines</td></tr>
<tr><td><code>TITLE_OVERFLOW_WRAP</code></td><td>Medium</td><td>Title wraps beyond 2 lines at roll mm</td><td>Shorten to concise print alias</td></tr>
<tr><td><code>EXCESSIVE_COPIES</code></td><td>Medium</td><td><code>copies &lt; 1</code> or <code>copies &gt; 5</code></td><td>Reset default copy count back to 1</td></tr>
</tbody>
</table>

<h2>Neutralizing Spreadsheet Formula Injection Safely</h2>
<p>Routing spreadsheets travel constantly among kitchen managers, agency assistants, and warehouse PCs. Per the <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection guide</a>, unescaped text beginning with formula characters risks unintended execution in Excel or LibreOffice. <strong>Export Safe CSV</strong> prefixes a literal single quote (<code>'</code>) onto risky text cells, preserves genuine negative numbers inside numeric columns, and writes a UTF-8 BOM (<code>\uFEFF</code>) so accented dish names render cleanly.</p>
<table>
<thead><tr><th>Leading Character</th><th>Example Input</th><th>Safe Export Action</th><th>Why Handled This Way</th></tr></thead>
<tbody>
<tr><td><code>=</code> (equals)</td><td><code>=CMD|' /C calc'!A0</code></td><td>Prefixed with <code>'</code></td><td>Neutralizes formula &amp; command triggers</td></tr>
<tr><td><code>+</code> (plus)</td><td><code>+SUM(E2:E30)</code></td><td>Prefixed with <code>'</code></td><td>Stops accidental spreadsheet calculation</td></tr>
<tr><td><code>-</code> (text string)</td><td><code>-Side Note</code></td><td>Prefixed with <code>'</code></td><td>Prevents formula trigger on labels</td></tr>
<tr><td><code>-</code> (numeric column)</td><td><code>-1</code></td><td>Left unescaped</td><td>Preserves raw numeric parsing on import</td></tr>
<tr><td><code>@</code>, tab, CR</td><td><code>@HYPERLINK(...)</code></td><td>Prefixed with <code>'</code></td><td>Neutralizes legacy spreadsheet triggers</td></tr>
</tbody>
</table>

<h2>Five Frequent Export Traps in Menu &amp; Warehouse Books</h2>
<p>Check for these silent formatting hiccups whenever moving files out of ERP or POS tools:</p>
<table>
<thead><tr><th>Export Trap</th><th>CSV Symptom</th><th>Root Cause</th><th>Quick Fix</th></tr></thead>
<tbody>
<tr><td>Inch labels in mm column</td><td><code>paper_mm = 4x6</code> fails</td><td>Text label instead of numeric mm</td><td>Enter <code>102</code> for 4×6" labels</td></tr>
<tr><td>Trailing spaces in station</td><td>Valid name still flagged</td><td>Hidden space beside <code>bar </code></td><td>Trim whitespace across station column</td></tr>
<tr><td>Marketing titles pasted raw</td><td>Dozens of <code>TITLE_OVERFLOW_WRAP</code></td><td>Used SEO title instead of short alias</td><td>Trim to 20–36 chars per paper width</td></tr>
<tr><td>Blank rows at bottom</td><td>Spurious <code>MISSING_FIELD</code> rows</td><td>Cleared text without deleting rows</td><td>Delete trailing empty rows cleanly</td></tr>
<tr><td>Accidental payment digits</td><td>Long 16-digit text in notes</td><td>Support pasted card digit into notes</td><td>Follow <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS</a> &amp; delete immediately</td></tr>
</tbody>
</table>

<h2>Triage Priority &amp; Catalogs Over 5,000 Rows</h2>
<p>Free users scan up to <strong>20 routing rows per pass</strong> across all seven flags. Pro ($19 one-time, $14.25 with <code>WELCOME25</code>) checks <strong>5,000 rows locally</strong> inside browser memory. For multi-brand hospitality groups above 5,000 SKUs, split cleanly by brand or location while verifying every file against the same six-station dictionary:</p>
<table>
<thead><tr><th>Catalog Size</th><th>Batching Strategy</th><th>Plan Tier</th><th>Est. Audit Time</th></tr></thead>
<tbody>
<tr><td>1 – 20 rows</td><td>Header &amp; wrap dry run</td><td>Free tier</td><td>1 minute</td></tr>
<tr><td>21 – 5,000 rows</td><td>Single full local sweep</td><td>Pro ($19 once)</td><td>3 – 5 minutes</td></tr>
<tr><td>5,001 – 15,000 rows</td><td>Split by branch (2–3 files)</td><td>Pro ($19 once)</td><td>10 minutes</td></tr>
</tbody>
</table>
<h2>Fast Remediation Order for Large Flagged Imports</h2>
<p>When a freshly exported file surfaces one hundred warning pills at once, clear upstream structure before cosmetic polish: first drop blank lines and resolve <code>MISSING_FIELD</code> + <code>DUPLICATE_SKU</code>; second export Safe CSV to clear <code>FORMULA_RISK</code>; third resolve <code>UNROUTED_STATION</code> and <code>INVALID_PAPER_MM</code> so no ticket drops silently; fourth reset runaway <code>EXCESSIVE_COPIES</code>; finally trim <code>TITLE_OVERFLOW_WRAP</code> aliases down to crisp two-line lengths.</p>
<h2>Complete Pre-Service Sign-Off Routine</h2>
<p>After anomalies reach zero, verify supply budgets against <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">small-business unit costing guides</a> and <a href="https://stripe.com/pricing" target="_blank" rel="noopener">public processing schedules</a>, keep static print templates tidy per <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page docs</a>, <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Core Web Vitals guidance</a>, <a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C accessible table standards</a>, and <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN table docs</a>, and keep customer slips factual per <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC business clarity guidance</a>. Save a dated UTF-8 backup copy before uploading live changes so rollback takes minutes if needed.</p>
<p><strong>Operational note:</strong> Local CSV auditing verifies syntax, station names, paper widths, copy counts, and wrap lengths strictly for operational prep. It does not certify printer firmware compatibility or statutory tax invoice compliance.</p>
<h2>Two-Person Pre-Rush Sign-Off for Menu &amp; Warehouse Drops</h2>
<p>Even small four-person food or retail teams eliminate Friday-night print emergencies by adopting a quick two-step review whenever changing more than fifty rows. First, the menu coordinator runs the draft spreadsheet inside Tab 3 until all seven flag categories reach zero, clicking Export Safe CSV to save a dated archive (such as <code>kitchen-routing-2026-12-27-safe.csv</code>). Second, the shift lead or operations manager opens that clean file, confirms paper-width allocations, copy counts, and gift-price hiding rules inside Tab 1, and shares a 90-day redacted link with floor supervisors so every station checks the exact same approved spec.</p>
<h2>Master Template Habits &amp; 90-Day Rollback Readiness</h2>
<p>Give every freelance assistant, agency helper, or supplier onboarding contact one blank eight-column master CSV containing two valid example rows, explicit millimeter paper width notes (<code>58</code>, <code>80</code>, or <code>102</code>—never inch strings), and lowercase station naming rules. Save every sheet strictly in UTF-8 encoding so multilingual names survive round-trips between Excel, Google Sheets, and storefront importers with zero garbled glyphs. Retain the previous clean safe CSV untouched for ninety days alongside your exported <code>@page</code> sample slip; if a new seasonal rollout causes confusion on the pass, reverting back to a known-good layout takes under three minutes instead of debugging under dinner-rush pressure.</p>
<p>Making this brief browser-local hygiene sweep part of every catalog change protects kitchen flow, reduces wasted thermal paper, keeps back-office laptops safe from formula injection, and ensures zero sensitive payment numbers ever reach physical order slips.</p>
`,
  htmlZh: `
<p>手工检查四款咖啡饮品只要半分钟，但在周五晚高峰前一次性导入涵盖多家分店的 4,500 行打印分单表，隐藏错误就很容易悄悄溜进后厨：多一个词就把 58mm 杯贴挤成四行；把 <code>packing</code> 拼错成 <code>pakcing</code> 让整类礼盒彻底不出单；测试完忘改 <code>copies = 9</code> 瞬间刷爆出餐口；或混入 <code>=CMD(...)</code> 触发安全警告。</p>
<p>在把新目录导入 <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> 或 <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a> 之前，先在浏览器本地内存中扫完最多 5,000 行 CSV，全程零上传。</p>

<h2>推荐的八列标准打印路由表结构</h2>
<p>严格按照 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 标准</a> 准备文件。表头不区分大小写，带引号且含逗号的菜名也能准确读取：</p>
<table>
<thead><tr><th>标准列名</th><th>字段类型</th><th>合法示例</th><th>本地核查内容</th></tr></thead>
<tbody>
<tr><td><code>sku</code></td><td>唯一货号文本</td><td><code>DMP-01</code></td><td>忽略大小写检查全局重复</td></tr>
<tr><td><code>title</code></td><td>简短打印简称</td><td><code>Crispy Pork Dumplings</code></td><td>按对应纸宽检测两行折行与公式</td></tr>
<tr><td><code>category</code></td><td>商品分类</td><td><code>hot</code> / <code>drink</code> / <code>gift</code></td><td>便于按类别批量核对</td></tr>
<tr><td><code>station</code></td><td>标准工位标识</td><td><code>kitchen</code> / <code>bar</code></td><td>须属于六类有效打印工位</td></tr>
<tr><td><code>paper_mm</code></td><td>58 / 80 / 102</td><td><code>80</code></td><td>拦下不支持的非法纸宽</td></tr>
<tr><td><code>copies</code></td><td>1–5 整数</td><td><code>1</code></td><td>阻止测试残留导致狂打多份</td></tr>
<tr><td><code>hide_price</code></td><td><code>yes</code> / <code>no</code></td><td><code>yes</code>（礼品单）</td><td>记录是否隐藏单价与总计</td></tr>
<tr><td><code>notes</code></td><td>可选备注</td><td><code>Chili oil side</code></td><td>扫描公式危险字符</td></tr>
</tbody>
</table>

<h2>七种自动行级风险标记全解</h2>
<p>在 SlipPrintBench 第 3 页签运行审核后，按影响营业的严重程度逐项清零：</p>
<table>
<thead><tr><th>风险标记</th><th>严重级别</th><th>触发条件</th><th>建议修正办法</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>严重</td><td>文本开头含 <code>= + - @ \t \r</code></td><td>点击“导出安全 CSV”前置单引号</td></tr>
<tr><td><code>UNROUTED_STATION</code></td><td>严重</td><td>工位不在六类标准名称内</td><td>改回正确工位标识防止漏单</td></tr>
<tr><td><code>INVALID_PAPER_MM</code></td><td>高</td><td>纸宽不是 58、80 或 102</td><td>统一填入标准毫米数值</td></tr>
<tr><td><code>DUPLICATE_SKU</code></td><td>高</td><td>文件内存在重复货号</td><td>删除过期旧行仅留一条有效记录</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>高</td><td>货号/品名/工位为空或数字非法</td><td>补齐缺项或清理末尾空行</td></tr>
<tr><td><code>TITLE_OVERFLOW_WRAP</code></td><td>中</td><td>按目标纸宽折行超过 2 行</td><td>缩短为简洁后厨/打包简称</td></tr>
<tr><td><code>EXCESSIVE_COPIES</code></td><td>中</td><td>打印份数小于 1 或大于 5</td><td>改回默认 1 份防浪费</td></tr>
</tbody>
</table>

<h2>为什么必须防表格公式注入</h2>
<p>打印路由表经常在店长、代运营助理和仓库电脑之间互相传递。根据 <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV 公式注入说明</a>，以危险符号开头的文本可能被桌面表格软件误执行。点击“导出安全 CSV”会自动在风险文本前加上单引号，保留数字列中的合法负数，并写入 UTF-8 BOM 防止多语言乱码。</p>
<table>
<thead><tr><th>开头危险字符</th><th>示例内容</th><th>安全导出处理方式</th><th>这样处理的原因</th></tr></thead>
<tbody>
<tr><td><code>=</code>（等号）</td><td><code>=CMD|' /C calc'!A0</code></td><td>前置单引号 <code>'</code></td><td>阻断危险公式或外部命令触发</td></tr>
<tr><td><code>+</code>（加号）</td><td><code>+SUM(E2:E30)</code></td><td>前置单引号 <code>'</code></td><td>防止表格误执行自动求和</td></tr>
<tr><td><code>-</code>（文本减号）</td><td><code>-Side Note</code></td><td>前置单引号 <code>'</code></td><td>避免普通备注被识别成公式</td></tr>
<tr><td><code>-</code>（合法数字列）</td><td><code>-1</code></td><td>保持原数字不变</td><td>保证导入后台时数字解析正确</td></tr>
<tr><td><code>@</code>、制表符、回车</td><td><code>@HYPERLINK(...)</code></td><td>前置单引号 <code>'</code></td><td>屏蔽旧版表格软件解析风险</td></tr>
</tbody>
</table>

<h2>导出菜单与仓库表格最易踩的五个坑</h2>
<p>每次从收银或库存系统导出 CSV 后，快速留意以下五项细节：</p>
<table>
<thead><tr><th>常见导出坑</th><th>文件症状</th><th>背后原因</th><th>快速修法</th></tr></thead>
<tbody>
<tr><td>纸宽写成英寸文字</td><td><code>paper_mm = 4x6</code> 报错</td><td>填了文字而非毫米数字</td><td>4×6 寸统一写成 <code>102</code></td></tr>
<tr><td>工位名末尾藏空格</td><td>拼写正确仍标未路由</td><td>粘贴时带出 <code>bar </code> 空格</td><td>清理工位列首尾空白字符</td></tr>
<tr><td>直接照抄长标题</td><td>大量 <code>TITLE_OVERFLOW_WRAP</code></td><td>用网页营销名充当打印名</td><td>精简到 20–36 字符简称</td></tr>
<tr><td>末尾留有空白行</td><td>报错一堆空行缺字段</td><td>只清了内容没删整行</td><td>删除末尾空行后再保存</td></tr>
<tr><td>备注夹带卡号数字</td><td>出现 16 位连续数字</td><td>客服误把卡号填进备注</td><td>遵循 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS</a> 立即删除</td></tr>
</tbody>
</table>

<h2>超过 5,000 行多店目录怎么分批查</h2>
<p>免费版单次可查最多 <strong>20 行</strong>并体验全部七类风险标记。专业版一次买断 $19（使用 <code>WELCOME25</code> 实付 $14.25）支持本地审核 <strong>5,000 行</strong>。遇到上万行跨品牌菜单，按门店拆成两三份即可，每份仍严格核对同一套六类标准工位：</p>
<table>
<thead><tr><th>目录规模</th><th>拆分方式</th><th>适用版本</th><th>预计耗时</th></tr></thead>
<tbody>
<tr><td>1 – 20 行</td><td>试跑表头与折行检查</td><td>免费版</td><td>约 1 分钟</td></tr>
<tr><td>21 – 5,000 行</td><td>单文件完整本地扫描</td><td>专业版（$19 买断）</td><td>3 – 5 分钟</td></tr>
<tr><td>5,001 – 15,000 行</td><td>按分店拆成 2–3 份</td><td>专业版（$19 买断）</td><td>约 10 分钟</td></tr>
</tbody>
</table>
<h2>遇到上百条告警时的推荐清理顺序</h2>
<p>先修结构再调文字：第一步删除空白行并修复 <code>MISSING_FIELD</code> 和 <code>DUPLICATE_SKU</code>；第二步通过“导出安全 CSV”消除 <code>FORMULA_RISK</code>；第三步解决 <code>UNROUTED_STATION</code> 与 <code>INVALID_PAPER_MM</code> 防止漏单截字；第四步改回过高的 <code>EXCESSIVE_COPIES</code>；最后统一精简超长品名，复扫显示 100% 干净后再导入线上。</p>
<h2>开餐与发版前的完整收尾习惯</h2>
<p>确认全部告警清零后，再对照 <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">成本预算指引</a>、<a href="https://stripe.com/pricing" target="_blank" rel="noopener">公开收款费率</a>、<a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page 规范</a>、<a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">核心网页性能建议</a>、<a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C 表格指引</a>、<a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN 表格参考</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC 清晰披露原则</a> 留好按日期命名的 UTF-8 安全备份，万一需要回退几分钟就能恢复。</p>
<p><strong>使用边界说明：</strong>本地 CSV 审核仅检查语法、工位标识、纸宽、份数与折行长度，供备货排版参考，不代表打印机硬件兼容认证或法定税控发票合规。</p>
<h2>高峰期前花两分钟完成双人复核与版本留档</h2>
<p>即使只有三四名员工的小型餐饮或零售团队，每次批量修改超过五十行打印数据时，也建议走一遍简单的双人确认：第一步，由运营同事在第 3 页签修净所有告警并导出带日期的安全 CSV；第二步，由当班主管在第 1 页签核对纸宽、默认份数与礼品单隐藏价格选项，再发送一条 90 天只读脱敏简报给各岗位负责人，确保前台、后厨与打包台照着同一份标准执行。</p>
<p>平时给兼职录入同事或代运营伙伴发一份空白八列标准模板，写明纸宽只能填 58、80 或 102 纯数字、工位一律用规定好的六个小写英文名，保存时统一选 UTF-8 编码防止中文乱码。同时保留最近九十天的上一版干净文件，真遇到突发调整三分钟就能恢复原状，不用在忙乱高峰期里手忙脚乱改表格。</p>
`,
  faqsEn: [
    ['How many routing CSV rows can SlipPrintBench check at once?', 'Free scans up to 20 rows per pass; the $19 one-time Pro unlock checks up to 5,000 rows locally in browser RAM.'],
    ['What number should I enter in paper_mm for 4x6 inch labels?', 'Enter 102 (4 inches ≈ 101.6 mm). Supported numeric values are 58, 80, and 102.'],
    ['Why did a valid drink name get flagged TITLE_OVERFLOW_WRAP?', 'At 58mm width (32 columns total, 20 left after price columns), titles exceeding 40 characters wrap past 2 lines—shorten to a concise print alias.'],
    ['Does Export Safe CSV change numeric paper widths or copy counts?', 'No. Numeric values stay unchanged while risky text cells gain a single-quote prefix and a UTF-8 BOM header.'],
    ['What triggers UNROUTED_STATION?', 'Any station outside the 6 standard IDs (kitchen, bar, cold-prep, packing, front-desk, dispatch), catching typos like pakcing immediately.'],
    ['Can I split a 12,000-row restaurant group catalog?', 'Yes. Split cleanly by branch or brand file while keeping duplicate SKU checks scoped cleanly per storefront.'],
  ],
  faqsZh: [
    ['单次最多可以审核多少行打印路由表？', '免费版单次可查最多 20 行；$19 一次买断升级专业版后，单次可在浏览器本地审核最多 5,000 行。'],
    ['4×6 英寸面单在 paper_mm 列里应该填什么数字？', '填写 102（4 英寸约 101.6 毫米）。目前支持 58、80 和 102 三种标准数值。'],
    ['为什么普通的饮品名称也会报折行超长？', '58mm 窄纸扣掉右侧价格列后每行品名约剩 20 列，超过 40 个字符就会折到第 3 行以上，改成简短简称即可。'],
    ['“导出安全 CSV”会改动数字纸宽或份数吗？', '不会。所有数字保持原值，仅给危险公式文本加前置单引号并写入 UTF-8 BOM。'],
    ['什么情况会触发 UNROUTED_STATION？', '工位列不在六类标准标识（kitchen、bar、cold-prep、packing、front-desk、dispatch）内时立刻标红，提前发现拼写错误。'],
    ['超过 5,000 行的大集团菜单能分批检查吗？', '可以。按分店或独立品牌拆成两三份上传，依然能精准筛查各店重复货号。'],
  ],
};
