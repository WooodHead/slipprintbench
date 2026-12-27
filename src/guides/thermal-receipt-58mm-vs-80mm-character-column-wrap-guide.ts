export default {
  slug: 'thermal-receipt-58mm-vs-80mm-character-column-wrap-guide',
  titleEn: 'Thermal Receipt 58mm vs 80mm Character Column & Wrap Guide (2026)',
  titleZh: '热敏小票 58mm 与 80mm 字符列宽及折行防错指南（2026）',
  descEn: 'Compare exact monospace column budgets across 58mm (32 col), 80mm (48 col), and 4x6 inch (64 col) thermal printers to prevent truncated dish titles and messy kitchen tickets.',
  descZh: '对比 58mm（32 列）、80mm（48 列）与 4×6 英寸（64 列）热敏打印机的真实等宽字符预算，避免菜品或商品名折行过长造成后厨与打包看错单。',
  htmlEn: `
<p>Every takeout kitchen, neighborhood coffee bar, and DTC warehouse eventually hits the same frustrating print surprise: a stylish drink name that looks clean on a widescreen monitor turns into five jagged wrapped lines on a narrow 58mm thermal ticket—pushing modifiers like “No peanuts” or “Oat milk” off the visual fold where busy staff glance only once. Choosing between 58mm rolls, 80mm rolls, and 4×6 inch direct-thermal packing labels requires matching your product title lengths strictly to real printable monospace column widths.</p>
<p>Storefront extensions like <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> ($119/yr, 34 reviews at 4.3 stars) and <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a> ($79/yr, 42 reviews at 4.0 stars) trigger live printer jobs reliably from checkout. Yet neither extension audits your entire product catalog inside local browser memory to flag 58mm wrap overflows, excessive ticket heights, or unrouted station names before Friday dinner rush hits.</p>

<h2>Real Monospace Column Budgets Across Common Thermal Formats</h2>
<p>Printable dot width matters far more than nominal paper width because every thermal head reserves left and right unprinted feed margins (typically 2mm–4mm per side). Using standard Font A (12×24 dots) at 203 dpi, here are the practical single-line character counts you should design around:</p>
<table>
<thead><tr><th>Paper Format</th><th>Physical Width</th><th>Printable Width</th><th>Full Line (Font A)</th><th>Reserved Price + Gap</th><th>Safe Item Title Budget</th></tr></thead>
<tbody>
<tr><td>58mm handheld / coffee</td><td>58 mm (2.28 in)</td><td>~48 mm</td><td><strong>32 chars</strong></td><td>12 chars</td><td>20 chars per line (40 max 2-line)</td></tr>
<tr><td>80mm kitchen / POS</td><td>80 mm (3.15 in)</td><td>~72 mm</td><td><strong>48 chars</strong></td><td>12 chars</td><td>36 chars per line (72 max 2-line)</td></tr>
<tr><td>4×6" thermal label</td><td>102 mm (4.00 in)</td><td>~96 mm</td><td><strong>64 chars</strong></td><td>12 chars</td><td>52 chars per line (104 max 2-line)</td></tr>
</tbody>
</table>
<p>Notice how quickly price columns eat into a 58mm roll: once you reserve 8 characters for right-justified totals (like <code>$125.00</code>), 3 characters for <code>2x </code> quantity prefixes, and 1 breathing gap, a 58mm café printer leaves only <strong>20 characters per row</strong> for the item label itself. Any descriptive menu title above 40 characters wraps onto 3+ lines immediately—triggering SP02 inside SlipPrintBench.</p>

<h2>Before &amp; After: Trimming Long Names for Clean 2-Line Tickets</h2>
<p>Marketing copy belongs on your web storefront, not on a grease-resistant kitchen ticket. Pair a concise short print alias alongside long SEO titles so chefs and baristas scan modifiers in half a second:</p>
<table>
<thead><tr><th>Storefront Marketing Title</th><th>Raw 58mm Wrap</th><th>Clean Print Alias</th><th>Lines Saved</th></tr></thead>
<tbody>
<tr><td>Extra Large Artisanal Caramelized Oat Latte</td><td>5 lines (overflow!)</td><td><code>Oat Caramel Latte L</code></td><td>3 lines / cup</td></tr>
<tr><td>House-Made Crispy Pork &amp; Scallion Dumplings</td><td>4 lines (crowded)</td><td><code>Pork Dumplings (8pc)</code></td><td>2 lines / dish</td></tr>
<tr><td>Single-Origin Unbleached Pour-Over Paper Filters</td><td>4 lines (truncated risk)</td><td><code>Paper Filters 100ct</code></td><td>2 lines / box</td></tr>
<tr><td>Hand-Crafted Ceramic Matte Speckled Dripper</td><td>4 lines (noisy)</td><td><code>Ceramic Dripper</code></td><td>2 lines / box</td></tr>
</tbody>
</table>
<p>Saving two lines per item across a four-item order shrinks each printed ticket by roughly 34 mm (1.34 inches). Over 2,400 monthly coffee tickets, that tidy alias convention alone prevents more than 81 meters of wasted thermal paper every single month.</p>

<h2>Font Scaling, Line Height &amp; 203 dpi Readability</h2>
<p>Resist shrinking CSS font size down to 7px just to jam a 60-character name onto one 58mm row. Low-cost thermal paper heads at 203 dpi blur tiny serifs and thin strokes, turning <code>8</code> into <code>B</code> and <code>0</code> into <code>O</code> under steam or warm kitchen heat lamps. Keep monospace body text at <strong>11px–12px equivalent (Font A)</strong> with at least 1.35 line height, using bold uppercase headers strictly for order numbers, quantities, and station tags. Pair crisp print markup with recommendations from <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page documentation</a>, <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Core Web Vitals guidance</a>, <a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C accessible table rules</a>, and <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN HTML table docs</a>.</p>
<table>
<thead><tr><th>Print Parameter</th><th>58mm Coffee Bar</th><th>80mm Kitchen Pass</th><th>4×6" Shipping Bench</th></tr></thead>
<tbody>
<tr><td>Recommended font family</td><td>Monospace sans</td><td>Monospace sans</td><td>Monospace sans</td></tr>
<tr><td>Min legible body size</td><td>11px / Font A</td><td>11px–12px / Font A</td><td>11px–12px / Font A</td></tr>
<tr><td>Safe page margin</td><td>2mm–3mm</td><td>3mm</td><td>4mm</td></tr>
<tr><td>Max ticket height (SP04)</td><td>220 mm</td><td>220 mm</td><td>152 mm (6 in label)</td></tr>
</tbody>
</table>

<h2>Five Hidden Layout Bugs That Break Live Order Printing</h2>
<p>Check for these five silent formatting defects ahead of every seasonal menu change or warehouse SKU drop:</p>
<table>
<thead><tr><th>Print Defect</th><th>Floor Symptom</th><th>Operational Cost</th><th>SlipPrintBench Check</th></tr></thead>
<tbody>
<tr><td>Long modifier wrapping</td><td>“NO NUTS” pushed to torn bottom edge</td><td>Wrong dish &amp; remake cost</td><td>SP02 overflow flag (&gt; 2 lines)</td></tr>
<tr><td>Missing paper width value</td><td>80mm slip printed onto 58mm roll</td><td>Right-side price clipped off</td><td><code>INVALID_PAPER_MM</code></td></tr>
<tr><td>Accidental payment digits</td><td>Long 16-digit card-like text in notes</td><td>Severe privacy handling risk</td><td>SP06 PAN pattern check</td></tr>
<tr><td>Non-gift prices left visible</td><td>Gift box recipient sees wholesale $</td><td>Embarrassing gift complaints</td><td><code>hidePrices</code> toggle preview</td></tr>
<tr><td>Oversized multi-page slip</td><td>Auto-cutter chops midway through item</td><td>Half-read items left on counter</td><td>SP04 ticket height cap</td></tr>
</tbody>
</table>

<h2>Weekly Print Template Hygiene &amp; Compliance Boundaries</h2>
<p>Run a ten-minute dry test whenever switching paper roll suppliers, editing product names, or importing menu CSV files. Sanitize spreadsheets per <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV syntax</a> and <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection protections</a>, protect sensitive customer payment data per <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS guidance</a> (never printing full card numbers on kitchen or packing slips), review unit supply budgets per <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">small-business costing guides</a>, check card fee overhead via <a href="https://stripe.com/pricing" target="_blank" rel="noopener">public processing schedules</a>, and ensure transparent customer slips per <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC business clarity guidance</a>.</p>
<table>
<thead><tr><th>Check Step</th><th>Cadence</th><th>Owner</th><th>Proof Retained</th></tr></thead>
<tbody>
<tr><td>Physical tear-line test print</td><td>Every new printer roll brand</td><td>Shift lead</td><td>Signed test ticket on board</td></tr>
<tr><td>5,000-row alias length sweep</td><td>Monthly / menu updates</td><td>Catalog ops</td><td>Clean UTF-8 safe CSV</td></tr>
<tr><td>Gift price suppression test</td><td>Before holiday peaks</td><td>Packing lead</td><td>Preview with <code>hidePrices</code> on</td></tr>
<tr><td>Station printer mapping check</td><td>Quarterly</td><td>Store manager</td><td>90-day redacted brief link</td></tr>
</tbody>
</table>
<h2>Practical Case: Fixing a 58mm Café Bottle-Neck</h2>
<p>A busy espresso bar processing 2,400 mobile pickup cups per month printed full Shopify titles onto 58mm adhesive cup stickers. Baristas complained that iced-milk modifications wrapped beneath the tear edge roughly once every forty drinks, triggering remakes during the 8 a.m. commute rush. Switching to 20-character print aliases validated inside SlipPrintBench trimmed average cup tickets from 96 mm down to 68 mm, dropped remake errors dramatically, and cut annual thermal roll purchases by nearly 30% with zero hardware changes.</p>
<h2>Separating Kitchen/Packing Layout From Fiscal Receipts</h2>
<p>Keep clear operational boundaries on every printed slip: kitchen prep tickets and gift packing lists exist solely to guide cooking, assembly, and accurate box stuffing. They are <strong>not</strong> government-certified fiscal tax invoices or VAT/GST statutory receipts. Always verify local electronic invoicing rules and tax receipt disclosures directly with your accountant or regional tax authority.</p>
<p><strong>Operational note:</strong> SlipPrintBench tests column wrapping, ticket length, station routing, and paper budgets strictly for layout planning. Physical output varies slightly by printer driver, DPI, and font firmware—always print one physical sample ticket before peak service.</p>
<h2>Comparing Direct Thermal vs Ink Ribbon Impact Printers</h2>
<p>Most espresso bars and packing desks use direct-thermal printers (no ink ribbon, heat-sensitive coated rolls), while hot grill lines sitting near open flames sometimes rely on impact dot-matrix printers using two-ply carbonless paper so tickets never darken from ambient heat. Both technologies use monospace column counts close to 32 columns (58mm) or 48 columns (80mm), meaning the exact same two-line item alias rules work identically across both hardware families. Testing your print names once against the narrowest active station in your building—usually a 58mm cup sticker printer—guarantees clean legibility on wider 80mm kitchen lines and 4×6 inch shipping labels without maintaining separate title columns for every device.</p>
<h2>Handling Multilingual Characters &amp; Double-Width Glyphs</h2>
<p>Stores printing bilingual menus (such as English alongside Chinese, Japanese, or Korean dish names) must budget column width twice as carefully. A single CJK character occupies roughly <strong>two monospace ASCII columns</strong> on standard thermal Font A ROMs. On a 58mm printer holding 32 ASCII columns, twenty characters reserved for item names fit only <strong>ten Chinese characters per row</strong> before wrapping. Always trim verbose dish descriptions into crisp four-to-eight-character short names when printing CJK receipts, keeping spice levels, allergen notices, and pickup numbers unclipped at the top of the slip.</p>
<p>Pair that disciplined naming convention with one quick visual scan across every active printer roll before Friday dinner rush starts. When staff read every line effortlessly without squinting or pulling tickets out of the holder to inspect the bottom margin, order accuracy climbs quickly and customer refund messages fall just as fast.</p>
`,
  htmlZh: `
<p>几乎每家外卖后厨、咖啡吧台与独立站打包台都会撞上同一个头疼问题：在电脑宽屏上看着很漂亮的商品名，一打到 58mm 热敏小票上就被折成四五截，“不要花生”“换燕麦奶”等关键备注也被挤到了最底下，忙起来根本顾不上看。合理区分 58mm、80mm 与 4×6 英寸热敏标签纸的真实等宽列数，是减少做错单、发错货的第一步。</p>
<p>常见自动化扩展如 <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a>（$119/年，34 条评价 4.3 分）与 <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a>（$79/年，42 条评价 4.0 分）擅长在下单后自动触发出纸，但都不会在高峰期之前在浏览器本地替你批量扫描整个商品目录的折行风险、单张票长与分单工位。</p>

<h2>三种常见热敏纸宽的真实等宽字符预算</h2>
<p>实际能印的字符数取决于有效打印头宽度，因为左右两侧通常要各留 2mm 至 4mm 空白走纸边距。按常见的 203 dpi 标准等宽字号（Font A，12×24 点）核算，各类纸宽的安全预算如下：</p>
<table>
<thead><tr><th>纸张规格</th><th>物理纸宽</th><th>可印宽度</th><th>整行最大字符数</th><th>价格与间距预留</th><th>品名安全列宽</th></tr></thead>
<tbody>
<tr><td>58mm 便携 / 咖啡吧台</td><td>58 mm</td><td>约 48 mm</td><td><strong>32 字符</strong></td><td>12 字符</td><td>单行 20 字符（两行最多 40）</td></tr>
<tr><td>80mm 后厨 / 收银小票</td><td>80 mm</td><td>约 72 mm</td><td><strong>48 字符</strong></td><td>12 字符</td><td>单行 36 字符（两行最多 72）</td></tr>
<tr><td>4×6 英寸热敏面单</td><td>102 mm</td><td>约 96 mm</td><td><strong>64 字符</strong></td><td>12 字符</td><td>单行 52 字符（两行最多 104）</td></tr>
</tbody>
</table>
<p>可见 58mm 小票非常紧张：去掉右侧金额（如 <code>$125.00</code>）占去的 8 列、前缀数量（如 <code>2x </code>）占去的 3 列与 1 列留白，每行只剩 <strong>20 个英文字符</strong>留给商品名称。任何超过 40 字符的营销长标题都会立刻折到第 3 行以上，直接触发 SlipPrintBench 的 SP02 超长预警。</p>

<h2>改造前后对比：精简打印简称让后厨一眼看清</h2>
<p>营销修饰语适合留在网页详情页里，而不适合印在油烟和蒸汽环绕的后厨小票上。给长标题配上简短清晰的打印简称，出单瞬间清爽许多：</p>
<table>
<thead><tr><th>网页营销长标题</th><th>直接打 58mm 的表现</th><th>精简后打印简称</th><th>每单节省行数</th></tr></thead>
<tbody>
<tr><td>Extra Large Artisanal Caramelized Oat Latte</td><td>折成 5 行，极易漏看备注</td><td><code>Oat Caramel Latte L</code></td><td>省 3 行 / 杯</td></tr>
<tr><td>House-Made Crispy Pork &amp; Scallion Dumplings</td><td>折成 4 行，挤满票面</td><td><code>Pork Dumplings (8pc)</code></td><td>省 2 行 / 份</td></tr>
<tr><td>Single-Origin Unbleached Pour-Over Filters</td><td>折成 4 行，右端紧贴边缘</td><td><code>Paper Filters 100ct</code></td><td>省 2 行 / 盒</td></tr>
<tr><td>Hand-Crafted Ceramic Matte Speckled Dripper</td><td>折成 4 行，查找变慢</td><td><code>Ceramic Dripper</code></td><td>省 2 行 / 件</td></tr>
</tbody>
</table>
<p>平均每件少打两行，一张四件小单就能缩短约 34 毫米。对月出 2,400 单的咖啡吧台来说，光是整理简称每月就能少浪费 81 米以上热敏纸。</p>

<h2>字号、行距与 203 dpi 清晰度底线</h2>
<p>千万别为了把长商品名硬放进一行而把字号缩到 7 像素。常规 203 dpi 热敏打印头遇上细小笔画很容易发虚黏连，蒸汽一熏就把 <code>8</code> 看成 <code>B</code>、把 <code>0</code> 看成 <code>O</code>。建议正文字号守住 <strong>11px–12px（Font A）</strong>、行距不低于 1.35 倍，仅对单号、份数和工位名加粗放大。打印样式与网页表格可参考 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page 规范</a>、<a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">核心网页性能建议</a>、<a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C 表格无障碍指引</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN 表格参考</a>。</p>
<table>
<thead><tr><th>核心排版参数</th><th>58mm 咖啡吧台</th><th>80mm 外卖后厨</th><th>4×6 英寸打包台</th></tr></thead>
<tbody>
<tr><td>推荐字体类型</td><td>清晰等宽无衬线</td><td>清晰等宽无衬线</td><td>清晰等宽无衬线</td></tr>
<tr><td>可读最小字号</td><td>11px / Font A</td><td>11px–12px / Font A</td><td>11px–12px / Font A</td></tr>
<tr><td>四周安全留白</td><td>2mm–3mm</td><td>3mm</td><td>4mm</td></tr>
<tr><td>单张长度建议上限</td><td>220 mm</td><td>220 mm</td><td>152 mm（6 寸标）</td></tr>
</tbody>
</table>

<h2>容易打乱出餐与打包节奏的五类常见隐患</h2>
<p>每次更换菜单或导入新货号前，重点核查这五项高频失误：</p>
<table>
<thead><tr><th>排版与打印隐患</th><th>现场直观现象</th><th>实际损失</th><th>本工具检查项</th></tr></thead>
<tbody>
<tr><td>长菜名连续折行</td><td>“去冰/忌口”被挤到撕纸边</td><td>做错单与返工赔付</td><td>SP02 折行超 2 行预警</td></tr>
<tr><td>纸宽填错数值</td><td>80mm 模板误发到 58mm 机</td><td>右侧金额被直接裁掉</td><td><code>INVALID_PAPER_MM</code></td></tr>
<tr><td>备注夹带卡号长数字</td><td>出现 15–16 位连续数字</td><td>严重隐私泄露风险</td><td>SP06 疑似卡号拦截</td></tr>
<tr><td>礼品单忘隐藏价格</td><td>收礼人直接看到采购售价</td><td>引发客诉与退换</td><td>隐藏价格实时预览开关</td></tr>
<tr><td>单票过长被切刀截断</td><td>一张订单被切在品名中间</td><td>后厨漏做下半截菜品</td><td>SP04 票长上限告警</td></tr>
</tbody>
</table>

<h2>每周十分钟排样体检与合规边界说明</h2>
<p>每逢换纸卷品牌、调整菜单或导入 CSV 清单前，先按 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 标准</a> 与 <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 防注入规则</a> 清理表格；严格遵循 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 隐私保护原则</a>，绝不在后厨单或装箱单上打印完整银行卡号；结合 <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">中小企业成本指引</a>、<a href="https://stripe.com/pricing" target="_blank" rel="noopener">公开在线收款费率</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC 清晰商业披露原则</a> 管好耗材预算与票据措辞。</p>
<table>
<thead><tr><th>体检动作</th><th>执行周期</th><th>负责岗位</th><th>留存凭证</th></tr></thead>
<tbody>
<tr><td>实际试打一张测试票</td><td>每次换新纸卷型号</td><td>当班主管</td><td>贴在出餐板留样</td></tr>
<tr><td>5,000 行品名折行扫查</td><td>每月或改菜单前</td><td>商品运营</td><td>UTF-8 安全备份表</td></tr>
<tr><td>礼品隐藏价格复核</td><td>大促和节日前</td><td>打包负责</td><td>隐藏金额预览截图</td></tr>
<tr><td>打印机工位映射复核</td><td>每季度一次</td><td>店长 / 运营</td><td>90 天脱敏简报链接</td></tr>
</tbody>
</table>
<h2>实战案例：把咖啡吧台 58mm 杯贴重做率压下去</h2>
<p>一家月出 2,400 杯线上自提单的咖啡吧台，原先直接把网店长标题印在 58mm 杯贴上。早高峰时“换燕麦奶”“少冰”等备注大约每四十杯就有一次折到底边漏看，不仅耽误排单还浪费原料。改用 20 字符打印简称并在 SlipPrintBench 全部校验通过后，单张杯贴长度从 96 mm 缩到 68 mm，做错重做显著减少，一年热敏纸卷采购费用也跟着省下近三成。</p>
<h2>后厨出单、装箱单与法定税控发票要分清</h2>
<p>内部流转的后厨制作单、吧台杯贴与礼品装箱单仅用于备餐、分拣与核对件数，<strong>并非</strong>税务机关认可的税控电子发票或正式增值税票据。正式开票与税务申报请务必以当地财务和税务法规为准。</p>
<p><strong>使用边界说明：</strong>SlipPrintBench 仅在浏览器本地检查热敏列宽折行、票长、工位分派与纸卷预算；不同品牌打印机固件与驱动留白略有差异，上线高峰期前请务必实打一张样张确认。</p>
<h2>直热式热敏机与针式复写后厨机的列宽共通点</h2>
<p>咖啡吧台与发货台普遍使用免墨带的直热式热敏机，而紧贴灶火高温区的餐馆后厨则常用带色带的双联针式复写打印机，避免热敏纸被烤黑。尽管成像原理不同，两类常见纸宽对应的等宽字符预算几乎一致（58mm 约 32 列，80mm 约 48 列），因此整理好的两行短品名规则在两种机型上都同样好用。平时核查时只需按店内最窄的那台打印机（通常是 58mm 杯贴机）把关，更宽的 80mm 后厨单和 4×6 寸发货标自然更宽敞清爽。</p>
<h2>双语小票与中文双倍宽度字符注意事项</h2>
<p>如果门店同时在票面打印中英文品名，务必要把字符占用算双倍：在常见热敏字库里，一个汉字通常相当于两个英文字符宽度。58mm 小票扣掉右侧金额列后只剩约 20 列英文宽度，折合成中文每行最多只能稳稳印下十个汉字。因此双语菜单更建议采用四到八个字的简短别名，把辣度、过敏提示与自提单号清晰放在最显眼位置，别让重要信息折到底边被裁掉。</p>
<p>每次新上季节饮品或打包礼盒，先花两分钟在网页台里切一遍窄宽纸预览，现场员工一眼看懂整张单，做错返工自然大幅减少。</p>
`,
  faqsEn: [
    ['How many characters fit on a 58mm vs 80mm thermal receipt?', 'At standard 203 dpi Font A, 58mm prints roughly 32 monospace characters per line (20 left for item names after price columns), while 80mm fits roughly 48 characters (36 for item names).'],
    ['Why does SlipPrintBench flag titles wrapping beyond 2 lines?', 'Items spilling onto 3–5 lines push prep modifiers like allergies or milk swaps toward the torn bottom edge where staff easily miss them during rush hours.'],
    ['Can I preview gift packing slips without showing prices?', 'Yes. Toggle Hide Prices in Tab 1 (or choose the Packing Slip 4x6 preset) to verify price-free layouts and export matching @page HTML.'],
    ['What paper sizes does SlipPrintBench support?', '58mm (32 col), 80mm (48 col), and 4x6 inch / 102mm thermal shipping labels (64 col).'],
    ['Does SlipPrintBench print directly over USB or Bluetooth?', 'No. It audits layout wrapping, station routing, paper budgets, and exports zero-JS @page HTML print templates inside browser memory.'],
    ['Are printed packing slips valid fiscal tax invoices?', 'No. Kitchen tickets and packing slips support operations only and do not constitute certified fiscal tax invoices.'],
  ],
  faqsZh: [
    ['58mm 和 80mm 热敏纸每行大概能印多少字符？', '按常见 203 dpi Font A 标准字号计算，58mm 每行约 32 个英文字符（扣除右侧金额后品名约留 20 列），80mm 约 48 个字符（品名约留 36 列）。'],
    ['为什么要对超过 2 行的折行品名亮预警？', '品名折成 3 至 5 行很容易把过敏提醒、换奶或去冰等重要备注挤到纸张底边，高峰期非常容易看漏。'],
    ['可以预览隐藏价格的礼品装箱单吗？', '可以。在第 1 页签勾选隐藏价格，或直接切到发货装箱单 4×6 英寸预设即可实时核查并导出无价格打印代码。'],
    ['当前支持哪些热敏纸张宽度？', '支持 58mm（32 列）、80mm（48 列）与 4×6 英寸 / 102mm 热敏面单（64 列）三种常见规格。'],
    ['工具会直接连接店内蓝牙或 USB 打印机出纸吗？', '不会。本工具专注在浏览器本地完成折行校验、工位表核查、纸卷测算与轻量 HTML 打印模板导出。'],
    ['生成的装箱单能当作正式税控发票使用吗？', '不能。后厨单与装箱单仅用于备货核对，不构成任何国家或地区的法定税控发票。'],
  ],
};
