export default {
  slug: 'multi-station-order-ticket-routing-and-paper-roll-budget-guide',
  titleEn: 'Multi-Station Order Ticket Routing & Paper Roll Budget Guide (2026)',
  titleZh: '多工位订单分单路由与月度热敏纸卷成本测算指南（2026）',
  descEn: 'Route hot food, cold prep, coffee bar, and packing items cleanly across six print stations while forecasting monthly 50m/80m thermal roll counts and annual supply spend.',
  descZh: '将热菜、凉菜、吧台饮品与礼品打包条目准确分派至六类打印工位，并按单票长度与月单量测算 50m/80m 热敏纸卷用量与年成本。',
  htmlEn: `
<p>Printing an entire twelve-item online order onto a single front-desk receipt forces runners to carry greasy paper back and forth between the grill, cold-prep station, espresso bar, and packing table. Splitting tickets cleanly by station keeps every team focused solely on its own queue—yet one misspelled station string (like <code>rooftop-oven</code> or <code>bar </code> with a trailing space) leaves an entire menu category unprinted while customers wait impatiently at the pickup counter.</p>
<p>Pairing multi-station order plugins like <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> ($119/yr, 34 reviews) with an up-front browser routing check protects both speed of service and annual thermal supply budgets across growing hospitality and retail brands.</p>

<h2>Six Standard Print Stations &amp; Clean Routing Rules</h2>
<p>Resist inventing dozens of near-duplicate printer labels across branches. SlipPrintBench standardizes on six crisp lowercase station identifiers so bulk spreadsheets stay predictable across staff turnover:</p>
<table>
<thead><tr><th>Station ID</th><th>Typical Items Routed</th><th>Preferred Paper Width</th><th>Price Visibility</th></tr></thead>
<tbody>
<tr><td><code>kitchen</code></td><td>Hot entrees, grilled mains, noodle bowls</td><td>80mm (48 col)</td><td>Optional (qty-first)</td></tr>
<tr><td><code>bar</code></td><td>Espresso drinks, iced teas, bottled beverages</td><td>58mm (32 col)</td><td>Optional</td></tr>
<tr><td><code>cold-prep</code></td><td>Salads, chilled starters, dessert cups</td><td>80mm (48 col)</td><td>Hidden or minimal</td></tr>
<tr><td><code>packing</code></td><td>Retail gift boxes, fragile ceramics, bundles</td><td>4×6" (102mm)</td><td>Hidden on gift orders</td></tr>
<tr><td><code>front-desk</code></td><td>Counter pastries, pickup handoff summary</td><td>58mm or 80mm</td><td>Show total</td></tr>
<tr><td><code>dispatch</code></td><td>Courier handoff slip, multi-box count</td><td>4×6" (102mm)</td><td>Hidden on gift orders</td></tr>
</tbody>
</table>

<h2>The Exact Formula for Monthly Thermal Roll Consumption</h2>
<p>Thermal paper costs look trivial per roll ($1.35 to $4.50), yet busy multi-store cafés and e-commerce warehouses quietly burn thousands of dollars per year—especially when duplicate copies or verbose marketing titles double ticket height. Use three plain measurements to forecast roll counts reliably:</p>
<table>
<thead><tr><th>Preset Profile</th><th>Monthly Orders</th><th>Avg Ticket Height</th><th>Roll Length</th><th>Monthly Rolls</th><th>Annual Paper Spend</th></tr></thead>
<tbody>
<tr><td>Takeout Kitchen (80mm)</td><td>1,400</td><td>86.8 mm</td><td>80 m ($2.10/roll)</td><td>1.52 rolls</td><td>$38.28 / station</td></tr>
<tr><td>Coffee Bar (58mm)</td><td>2,400</td><td>78.4 mm</td><td>50 m ($1.35/roll)</td><td>3.76 rolls</td><td>$60.96 / station</td></tr>
<tr><td>Packing Slip (4×6" label)</td><td>900</td><td>74.2 mm</td><td>150 m ($4.50/roll)</td><td>0.45 rolls</td><td>$24.04 / bench</td></tr>
<tr><td>High-Vol Kitchen (3 copies!)</td><td>3,500</td><td>142.0 mm</td><td>80 m ($2.10/roll)</td><td><strong>18.64 rolls</strong></td><td><strong>$469.67 / station</strong></td></tr>
</tbody>
</table>
<p>Notice the compounding multiplier on that fourth row: raising ticket height from 86 mm to 142 mm <em>and</em> accidentally setting <code>copies = 3</code> multiplies paper usage more than twelvefold. Enforcing SP05 (1–5 copy cap, default 1 per station) and concise 2-line aliases keeps supply bills lean and prevents printers from running empty mid-lunch rush.</p>

<h2>Five Multi-Station Failure Modes to Eliminate Before Rush</h2>
<p>Audit these routing mistakes whenever adding seasonal dishes, pop-up kiosks, or weekend catering trays:</p>
<table>
<thead><tr><th>Routing Defect</th><th>Kitchen / Dock Impact</th><th>Root Cause</th><th>Automated Check</th></tr></thead>
<tbody>
<tr><td>Unmapped station string</td><td>Ticket silently skipped at printer</td><td>Typo such as <code>kitchne</code> or <code>rooftop-oven</code></td><td><code>UNROUTED_STATION</code> &amp; SP03</td></tr>
<tr><td>Trailing space in CSV</td><td>String mismatch breaks rule engine</td><td>Pasted <code>bar </code> with hidden space</td><td>Trimmed station lookup</td></tr>
<tr><td>Duplicate copy count</td><td>Kitchen cooks same order twice</td><td><code>copies = 9</code> left after party test</td><td><code>EXCESSIVE_COPIES</code> &amp; SP05</td></tr>
<tr><td>Wrong paper roll on station</td><td>Prices cut off on narrow bar head</td><td>80mm item routed to 58mm bar printer</td><td>SP01 &amp; <code>INVALID_PAPER_MM</code></td></tr>
<tr><td>Missing fallback printer</td><td>Offline kitchen unit drops tickets</td><td>No backup desk routing policy</td><td>Documented desk fallback</td></tr>
</tbody>
</table>

<h2>Budgeting Printer Supplies Across 1 to 10 Locations</h2>
<p>When managing supplies across multiple storefronts, follow <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">small-business unit costing guides</a> alongside <a href="https://stripe.com/pricing" target="_blank" rel="noopener">public processing fees</a> to bundle hardware maintenance, thermal rolls, and software licenses into one clear fulfillment line item. Keep BPA-free or phenol-free thermal paper stock specs documented cleanly for staff safety, and keep customer slips clear per <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC advertising clarity guidance</a>.</p>
<table>
<thead><tr><th>Store Group Size</th><th>Typical Active Stations</th><th>Est. Monthly Rolls (1× copy)</th><th>Suggested Reorder Cadence</th></tr></thead>
<tbody>
<tr><td>1 café / takeout counter</td><td>2 stations (bar + kitchen)</td><td>5 – 6 rolls</td><td>Buy 1 case (50 rolls) every 8 mo</td></tr>
<tr><td>3 neighborhood locations</td><td>6 – 8 stations</td><td>16 – 22 rolls</td><td>Quarterly bulk case delivery</td></tr>
<tr><td>5 regional kitchens</td><td>12 – 15 stations</td><td>30 – 45 rolls</td><td>Monthly scheduled case drop</td></tr>
<tr><td>10 multi-brand sites</td><td>24 – 30 stations</td><td>65 – 95 rolls</td><td>Central warehouse pallet order</td></tr>
</tbody>
</table>

<h2>Clean Documentation Standards for Print Ops Teams</h2>
<p>Pair live station queues inside <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a> with clean static references complying with <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page rules</a>, <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Core Web Vitals guidance</a>, <a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C accessible table tutorials</a>, and <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN HTML table docs</a>. Keep bulk routing spreadsheets sanitized with <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV rules</a>, <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection protections</a>, and <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS card-data exclusion rules</a>.</p>
<table>
<thead><tr><th>Ops Artifact</th><th>Who Uses It</th><th>Refresh Cadence</th><th>Format</th></tr></thead>
<tbody>
<tr><td>Station ID dictionary</td><td>Menu manager &amp; devs</td><td>Quarterly</td><td>Safe UTF-8 CSV</td></tr>
<tr><td>Printer sample slip</td><td>New shift hires</td><td>Every menu change</td><td>Zero-JS <code>@page</code> HTML</td></tr>
<tr><td>Roll consumption log</td><td>Purchasing lead</td><td>Monthly</td><td>Tab 1 metric export</td></tr>
<tr><td>90-day redacted brief</td><td>Franchise partners</td><td>Per rollout</td><td>Read-only share URL</td></tr>
</tbody>
</table>
<h2>Practical Walkthrough: Catching an Unrouted Holiday Tray</h2>
<p>Before Thanksgiving catering opened, a takeout kitchen added twelve family-style trays inside a bulk spreadsheet, typing <code>catering-hot</code> in the station column even though only <code>kitchen</code>, <code>cold-prep</code>, and <code>bar</code> printers existed on site. Running Tab 3 locally caught all twelve <code>UNROUTED_STATION</code> rows immediately before launch day, avoiding silent unprinted orders during peak holiday pickup hours.</p>
<h2>Fallback Habits When a Single Station Runs Out of Paper</h2>
<p>Even well-planned restaurants hit an occasional empty roll mid-shift. Tape a concise printed card beside each printer pointing to the nearest backup station and store a spare 2-roll sleeve directly under every counter terminal. Keep order copy counts at 1 by default so backup reroutes never flood staff with duplicate tickets—and verify every physical order slip clearly excludes full card numbers or sensitive internal cost fields.</p>
<p><strong>Operational note:</strong> Paper roll estimates and station checks in SlipPrintBench assume uniform feed margins and standard 203 dpi line heights strictly for fulfillment budgeting. Actual roll yield varies with printer brand, cutter gap, and logo bitmap density.</p>
<h2>Choosing Between One Combined Ticket &amp; Split Station Tickets</h2>
<p>Not every shop benefits from splitting tickets immediately. A two-person bakery counter serving twelve orders an hour runs faster with a single 80mm summary receipt on the front bench. Once daily volume climbs past eighty orders—or when hot cooking, chilled plating, and beverage prep sit more than ten feet apart—routing each SKU to its dedicated printer cuts walking time dramatically and stops cooks from reading irrelevant coffee lines. Use SlipPrintBench to test both modes side by side: compare total paper meters burned per month against labor minutes saved per shift before investing in extra network printers.</p>
<h2>Standardizing Printer Spare Inventory &amp; Core Sizes</h2>
<p>Multi-location operators save real purchasing headaches by standardizing on just one core diameter and one roll length across sibling branches—typically 80mm × 80m rolls with 12mm inner cores for POS/kitchen stations, plus 58mm × 50m rolls for handheld or cup-label desks. Avoid mixing three slightly different roll brands that leave extra partial cores cluttering storage shelves. Track your monthly roll estimate from Tab 1 directly beside supplier case sizes (usually 30 or 50 rolls per box) and place automatic reorder reminders whenever shelf stock drops to two weeks of demand.</p>
<p>Review station balance quarterly alongside menu updates. If one kitchen printer handles 75% of all order lines while a secondary prep unit sits nearly idle, shifting two cold appetizer SKUs to <code>cold-prep</code> smooths rush throughput immediately without spending a dollar on new equipment.</p>
`,
  htmlZh: `
<p>如果把一张十几样商品的线上大单全打在前台同一张小票上，传菜员就得拿着油腻的纸条在热灶、凉菜、吧台和打包台之间来回跑腿。按工位精准拆单能让每个岗只盯自己的队列，可只要表格里写错一个工位名（例如多打个空格或写成 <code>rooftop-oven</code>），整类菜品就会悄悄不出单，让顾客在窗口干等。</p>
<p>把 <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a>（$119/年，34 条评价）等自动出单扩展和上线前的本地路由核查搭配起来，既能稳住出餐速度，又能管紧多门店的热敏纸卷年度开销。</p>

<h2>推荐统一使用的六类标准打印工位标识</h2>
<p>切忌让各分店随意起名，日久天长极易出现五六种近似拼写。SlipPrintBench 预设了六类清爽的小写标准工位名，方便多人协作与跨店复制：</p>
<table>
<thead><tr><th>标准工位标识</th><th>常见分派条目</th><th>推荐纸张宽度</th><th>价格显示建议</th></tr></thead>
<tbody>
<tr><td><code>kitchen</code></td><td>热菜、主食、煎炸与面点</td><td>80mm（48 列）</td><td>可选（数量优先）</td></tr>
<tr><td><code>bar</code></td><td>现磨咖啡、茶饮与瓶装冷饮</td><td>58mm（32 列）</td><td>可选</td></tr>
<tr><td><code>cold-prep</code></td><td>沙拉、凉菜与冷藏甜品杯</td><td>80mm（48 列）</td><td>可隐藏或精简</td></tr>
<tr><td><code>packing</code></td><td>易碎礼盒、零售器皿与套装</td><td>4×6 英寸（102mm）</td><td>礼品单务必隐藏</td></tr>
<tr><td><code>front-desk</code></td><td>柜台糕点与自提核验汇总</td><td>58mm 或 80mm</td><td>显示总计金额</td></tr>
<tr><td><code>dispatch</code></td><td>快递交接联与多箱件数贴</td><td>4×6 英寸（102mm）</td><td>礼品单务必隐藏</td></tr>
</tbody>
</table>

<h2>精确测算月度纸卷消耗与全年耗材成本</h2>
<p>单卷热敏纸看着便宜（约 $1.35 至 $4.50），可一旦单量上来、菜名冗长又误开了多份重复打印，多店一年的纸卷费用就会悄悄破千。按“月单量 × 单票长度 × 份数 ÷ 每卷米数”即可算得清清楚楚：</p>
<table>
<thead><tr><th>场景预设</th><th>月订单量</th><th>平均票长</th><th>纸卷规格与单价</th><th>月均消耗卷数</th><th>全年纸卷支出</th></tr></thead>
<tbody>
<tr><td>外卖后厨（80mm）</td><td>1,400 单</td><td>86.8 mm</td><td>80 米（$2.10/卷）</td><td>1.52 卷</td><td>$38.28 / 工位</td></tr>
<tr><td>咖啡吧台（58mm）</td><td>2,400 单</td><td>78.4 mm</td><td>50 米（$1.35/卷）</td><td>3.76 卷</td><td>$60.96 / 工位</td></tr>
<tr><td>发货装箱（4×6 寸）</td><td>900 单</td><td>74.2 mm</td><td>150 米（$4.50/卷）</td><td>0.45 卷</td><td>$24.04 / 台面</td></tr>
<tr><td>高量后厨（误设 3 份）</td><td>3,500 单</td><td>142.0 mm</td><td>80 米（$2.10/卷）</td><td><strong>18.64 卷</strong></td><td><strong>$469.67 / 工位</strong></td></tr>
</tbody>
</table>
<p>注意第四行的放大效应：票长拉长再叠加误填 <code>copies = 3</code>，耗纸量直接翻了十二倍以上。靠 SP05 守住单品 1–5 份范围（默认 1 份）并把品名精简到两行以内，既省纸又减少高峰期断纸换卷。</p>

<h2>开业与大促前必须排除的五类分单失误</h2>
<p>每次上新季节菜品、开快闪档口或推周末礼盒时，先扫查这五类高发问题：</p>
<table>
<thead><tr><th>分单故障类型</th><th>现场后果</th><th>常见原因</th><th>自动检测方式</th></tr></thead>
<tbody>
<tr><td>工位名未登记</td><td>整类菜品默默不出纸</td><td>拼错如 <code>kitchne</code> 或 <code>rooftop-oven</code></td><td><code>UNROUTED_STATION</code> 与 SP03</td></tr>
<tr><td>单元格末尾藏空格</td><td>规则无法匹配对应打印机</td><td>粘贴了带空格的 <code>bar </code></td><td>导入时自动修剪首尾空格</td></tr>
<tr><td>打印份数设太大</td><td>后厨重复多做两份餐</td><td>活动测试后忘改回 <code>copies = 1</code></td><td><code>EXCESSIVE_COPIES</code> 与 SP05</td></tr>
<tr><td>窄纸机收到宽票</td><td>右侧价格和备注被截断</td><td>80mm 条目分到了 58mm 吧台</td><td>SP01 与 <code>INVALID_PAPER_MM</code></td></tr>
<tr><td>缺少备用打印机策略</td><td>某台断网导致漏单</td><td>没有指定顶班转打工位</td><td>门店墙面贴好转单卡</td></tr>
</tbody>
</table>

<h2>按 1 至 10 家门店规划热敏纸卷补货节奏</h2>
<p>多店经营时，可参考 <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">中小企业成本预算指引</a> 与 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">公开收款费率</a>，把打印耗材单独纳入履约费用核算；采购时留意选用无双酚类环保热敏纸，票面表达遵循 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC 清晰商业披露原则</a>：</p>
<table>
<thead><tr><th>门店规模</th><th>常见活跃工位数</th><th>月均耗卷（1 份）</th><th>推荐补货周期</th></tr></thead>
<tbody>
<tr><td>单店咖啡 / 外卖窗口</td><td>2 个（吧台 + 后厨）</td><td>5 – 6 卷</td><td>每 8 个月整箱备 50 卷</td></tr>
<tr><td>3 家社区门店</td><td>6 – 8 个工位</td><td>16 – 22 卷</td><td>按季度整箱配送</td></tr>
<tr><td>5 家区域厨房</td><td>12 – 15 个工位</td><td>30 – 45 卷</td><td>按月固定箱装补货</td></tr>
<tr><td>10 家多品牌站点</td><td>24 – 30 个工位</td><td>65 – 95 卷</td><td>中心仓整托盘采购</td></tr>
</tbody>
</table>

<h2>建立清爽可传承的打印运营资料包</h2>
<p>让线上插件 <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a> 专注出单，把规则与样式备份在标准文档里：打印样式遵循 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page 规范</a>，网页展示遵守 <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">核心网页性能建议</a>、<a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C 表格指引</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN 表格参考</a>；批量表遵守 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 标准</a>、<a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 防注入规则</a> 及 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 卡号屏蔽要求</a>。</p>
<table>
<thead><tr><th>留存资料</th><th>使用人员</th><th>更新频率</th><th>推荐格式</th></tr></thead>
<tbody>
<tr><td>标准工位字典</td><td>菜单运营与技术</td><td>每季度一次</td><td>安全 UTF-8 CSV</td></tr>
<tr><td>样张排版文件</td><td>新入职当班员工</td><td>每次改菜单</td><td>零脚本 <code>@page</code> HTML</td></tr>
<tr><td>纸卷用量月账</td><td>采购负责同事</td><td>每月一次</td><td>第 1 页签测算数据</td></tr>
<tr><td>90 天脱敏简报</td><td>加盟或合作门店</td><td>每次改版</td><td>只读加密链接</td></tr>
</tbody>
</table>
<h2>实战案例：提前拦住十二份假日未分派大盘</h2>
<p>一家外卖厨房在节前批量新增十二款家庭聚餐拼盘，录入员顺手在工位列写了 <code>catering-hot</code>，可店内实际只配了后厨、凉菜与吧台三台打印机。发版前在第 3 页签扫完表，当场标红全部十二行未路由异常，避免了节日高峰期十二张高客单订单默默不出单的尴尬。</p>
<h2>断纸或设备离线时的简单应急习惯</h2>
<p>再周全的门店高峰期也难免遇到某台打印机临时缺纸。建议在每台终端底下常备两卷备用纸，并在机身旁贴一张写明“备用转打去哪个工位”的小卡片。默认份数保持 1 份，既减少纸耗，又避免临时转单把两台机器都塞满重复票据。</p>
<p><strong>使用边界说明：</strong>SlipPrintBench 的纸卷与工位测算按常规走纸留白与 203 dpi 行高估算，供耗材采购预算参考；实际消耗会因机型切刀间距和图形徽标大小有所浮动。</p>
<h2>什么时候该合并出单、什么时候该按工位拆单</h2>
<p>并非所有小店从第一天起都需要拆出多台打印机。如果是一家两人小烘焙坊、每小时也就十几笔自提单，前台打一张 80mm 汇总票反而省纸省事。可一旦日单量超过八十单，或者热食灶台、冷餐备菜区和饮品吧台相隔较远，把对应商品分别送到各自工位打印就能省下大量来回跑动时间，也让厨师不用在长单里翻找与自己无关的咖啡饮料。建议先在工作台里对比合并与拆单后的月度纸卷消耗，再决定要不要添置第二台网口打印机。</p>
<h2>统一纸卷规格与两周安全备货习惯</h2>
<p>拥有多家分店的经营者最好统一采购规格，例如后厨统一用 80mm×80 米卷纸、吧台统一用 58mm×50 米卷纸，避免不同品牌纸芯混堆占仓库。把第 1 页签算出来的月耗卷数和常见整箱装数（每箱 30 卷或 50 卷）对照记录，每当库存剩不到两周用量时就提前下单补货，高峰期再也不用临时跑文具店买贵价散卷。每季度也可以看看各工位出单占比，把几道凉菜从繁忙的热灶转给冷餐工位，不用花一分钱买设备就能让出餐顺畅许多。</p>
`,
  faqsEn: [
    ['Which six standard stations does SlipPrintBench check?', 'kitchen, bar, cold-prep, packing, front-desk, and dispatch (case-insensitive, whitespace trimmed).'],
    ['How is monthly thermal roll count estimated?', 'Monthly orders multiplied by ticket length (mm) and max copy count, divided by roll length in millimeters (rollMeters x 1000).'],
    ['What happens if a CSV item specifies copies = 9?', 'Tab 3 flags EXCESSIVE_COPIES and SP05 turns red so accidental multi-copy spikes never waste thermal paper or confuse cooks.'],
    ['Can I test 50m rolls vs 80m rolls?', 'Yes. Edit Roll Length (m) and Roll Cost ($) directly inside Tab 1 and monthly/annual budgets update immediately.'],
    ['Does SlipPrintBench share internal costs in 90-day brief links?', 'No. Shared briefs contain layout width, station counts, and roll forecasts—never private supplier pricing or card details.'],
    ['What triggers the card-number safety warning (SP06)?', 'Any 15–16 digit numeric sequence resembling a payment card PAN inside item titles or order notes triggers RISK immediately.'],
  ],
  faqsZh: [
    ['工具默认校验哪六类标准打印工位？', '分别为 kitchen、bar、cold-prep、packing、front-desk 与 dispatch，不区分大小写并自动去除首尾空格。'],
    ['月度热敏纸卷用量是怎么算出来的？', '用“月订单数 × 单票长度（mm）× 最高打印份数”，再除以单卷总长度（米数 × 1000）即可得出预计消耗卷数。'],
    ['如果表格里某行误填了打印 9 份会怎样？', '第 3 页签会立刻标出 EXCESSIVE_COPIES，SP05 同步告警，避免误打多份造成浪费和重复备餐。'],
    ['可以自己改 50m 或 80m 纸卷长度与单价吗？', '可以。在工作台第 1 页签直接修改卷长和单价，月耗卷与年预算会实时重算。'],
    ['90 天只读简报链接会泄露敏感数据吗？', '不会。简报仅包含纸宽、工位摘要与纸卷预算，不含内部采购底价或卡号隐私。'],
    ['什么情况下会触发卡号安全告警（SP06）？', '当商品标题或备注里混入 15 至 16 位连续疑似银行卡号数字时，会立刻判定为风险状态提醒清理。'],
  ],
};
