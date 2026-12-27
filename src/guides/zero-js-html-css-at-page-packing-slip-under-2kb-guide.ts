export default {
  slug: 'zero-js-html-css-at-page-packing-slip-under-2kb-guide',
  titleEn: 'Zero-JS HTML & CSS @page Packing Slip Under 2 KB Guide (2026)',
  titleZh: '不足 2 KB 的零脚本 HTML 与 CSS @page 装箱单指南（2026）',
  descEn: 'Export crisp, accessible, zero-JavaScript thermal receipts and 4x6 inch packing slips with scoped CSS @page sizing that print cleanly from any browser.',
  descZh: '使用精简 CSS @page 页面规则导出不足 2 KB 的零脚本纯 HTML 热敏小票与 4×6 英寸装箱单，不依赖重型组件且支持礼品单隐藏价格。',
  htmlEn: `
<p>Generating clean packing slips and kitchen order tickets should never require bundling a 400 KB PDF generator library or waiting two seconds for an external print microservice to render simple line items. Modern desktop and mobile browsers natively honor CSS <code>@page</code> physical dimensions directly from static semantic HTML—letting you ship crisp 58mm, 80mm, or 4×6 inch tickets under 1.2 KB uncompressed.</p>
<p>SlipPrintBench generates a self-contained zero-JavaScript <code>.spc</code> HTML print template styled specifically for monospace thermal output. It prints reliably via native browser print dialogs, embeds cleanly inside fulfillment dashboards or vendor emails, respects gift-order price hiding automatically, and omits every internal unit cost field structurally before leaving your browser.</p>

<h2>Payload &amp; Core Web Vitals Benchmark</h2>
<p>Compare zero-JS semantic HTML slips against heavy document generators under <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Google Core Web Vitals guidance</a>:</p>
<table>
<thead><tr><th>Slip Generation Method</th><th>Extra JS Weight</th><th>Render Latency</th><th>Offline Ready?</th><th>Cost Leak Risk</th></tr></thead>
<tbody>
<tr><td>Client-side PDF canvas bundle</td><td>320 – 650 KiB</td><td>350 – 900 ms</td><td>Partial</td><td>May embed hidden props</td></tr>
<tr><td>Hosted remote print iframe</td><td>180+ KiB + TLS</td><td>400 – 1,500 ms</td><td>No</td><td>Remote outage risk</td></tr>
<tr><td>Raster PNG ticket graphic</td><td>0 KiB</td><td>Low (blurry text)</td><td>Yes</td><td>Hard to search / copy</td></tr>
<tr><td>SlipPrintBench zero-JS HTML</td><td><strong>0 KiB</strong></td><td><strong>Instant (0 ms JS)</strong></td><td><strong>Yes — crisp vector</strong></td><td><strong>Zero COGS serialized</strong></td></tr>
</tbody>
</table>

<h2>CSS @page Dimensions Mapped to Real Thermal Stock</h2>
<p>Per <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page documentation</a>, explicit millimeter rules stop browsers from accidentally shrinking a narrow 58mm ticket onto an A4 sheet with giant empty margins:</p>
<table>
<thead><tr><th>Paper Stock</th><th>CSS <code>@page</code> Rule</th><th>Container <code>max-width</code></th><th>Margin Guidance</th></tr></thead>
<tbody>
<tr><td>58mm café roll</td><td><code>@page{size:58mm auto;margin:3mm}</code></td><td><code>220px</code></td><td>3mm edge margin keeps text clear</td></tr>
<tr><td>80mm kitchen roll</td><td><code>@page{size:80mm auto;margin:3mm}</code></td><td><code>300px</code></td><td>Auto height ends cleanly at tear bar</td></tr>
<tr><td>4×6" shipping label</td><td><code>@page{size:102mm 152mm;margin:3mm}</code></td><td><code>380px</code></td><td>Exact fixed height matches peel labels</td></tr>
</tbody>
</table>
<p>Setting <code>auto</code> height on continuous 58mm and 80mm thermal rolls tells compatible browser print engines to terminate paper feed right after the final disclaimer line instead of burning blank whitespace up to 11 inches.</p>

<h2>Accessible Table Semantics Inside Every Generated Slip</h2>
<p>Following <a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C accessible table tutorials</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN HTML table documentation</a> guarantees every slip stays crisp on thermal heads, screens, and assistive readers alike:</p>
<table>
<thead><tr><th>HTML Element</th><th>Exact Print Purpose</th><th>Sloppy Alternative</th><th>SlipPrintBench Output</th></tr></thead>
<tbody>
<tr><td><code>&lt;b&gt;</code> header</td><td>Store name &amp; order reference</td><td>Detached heading above border</td><td>Inside dashed <code>.spc</code> frame</td></tr>
<tr><td><code>&lt;thead&gt;</code></td><td>Item, Stn, optional Amt</td><td>Div rows that shift misaligned</td><td>Fixed-width collapsed columns</td></tr>
<tr><td><code>&lt;tfoot&gt;</code> total</td><td>Shown only when prices visible</td><td>Hardcoded footer on gift orders</td><td>Omitted automatically when hidden</td></tr>
<tr><td>Dashed hairline border</td><td>Evokes exact thermal tear slip</td><td>Heavy nested card boxes</td><td>Single crisp dashed frame</td></tr>
</tbody>
</table>

<h2>Gift Price Suppression &amp; PCI Data Hygiene</h2>
<p>Two common fulfillment errors damage buyer trust fast: printing full selling prices inside gift parcels, or echoing raw card-number strings inside staff notes. Toggling <strong>Hide Prices</strong> strips every dollar figure and total row cleanly from both preview and HTML export, while SP06 flags any 15–16 digit numeric string per <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS data hygiene standards</a>. Keep disclaimers factual per <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC business clarity guidance</a>.</p>
<table>
<thead><tr><th>Slip Field</th><th>Standard Order</th><th>Gift Order (<code>hidePrices=true</code>)</th><th>Security Note</th></tr></thead>
<tbody>
<tr><td>Store name &amp; order ref</td><td>Included</td><td>Included</td><td>Confirms pickup or box match</td></tr>
<tr><td>Qty &amp; print item title</td><td>Included</td><td>Included</td><td>Wrapped cleanly for target roll</td></tr>
<tr><td>Print station tag</td><td>Included</td><td>Included</td><td>Guides kitchen or packing bench</td></tr>
<tr><td>Unit / order prices</td><td>Included</td><td><strong>Removed completely</strong></td><td>Protects gift surprise</td></tr>
<tr><td>Card PAN / COGS</td><td><strong>Never</strong></td><td><strong>Never</strong></td><td>SP06 blocks card-like sequences</td></tr>
</tbody>
</table>

<h2>Separating Static Templates From Live Print Dispatch</h2>
<p>Let <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> or <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a> trigger unattended printer queues inside live stores, while using zero-JS <code>.spc</code> HTML cards for driver tests, franchise spec books, and manual backup printing. Audit CSV imports via <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 syntax</a> and <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV Injection safeguards</a>, tracking fulfillment supplies with <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">small-business unit costing guides</a> and <a href="https://stripe.com/pricing" target="_blank" rel="noopener">public processing schedules</a>.</p>
<table>
<thead><tr><th>QA Gate Before Rollout</th><th>Target</th><th>Quick Check</th></tr></thead>
<tbody>
<tr><td>Uncompressed byte size</td><td>Under 2,048 bytes</td><td>Green SP08 pill in Tab 4</td></tr>
<tr><td>Zero JavaScript</td><td>0 <code>&lt;script&gt;</code> tags</td><td>Inspect code box before copy</td></tr>
<tr><td>Exact <code>@page</code> rule</td><td>Matches active roll mm</td><td>First line inside <code>&lt;style&gt;</code></td></tr>
<tr><td>Non-fiscal disclaimer</td><td>Visible at ticket bottom</td><td>SP10 green pass badge</td></tr>
</tbody>
</table>
<h2>Physical Driver Verification Before Peak Hours</h2>
<p>Browser print dialogs occasionally inject default browser headers (date, URL, page number) on top of thermal slips unless operators toggle off “Headers and footers” once inside Chrome or Safari print settings. Write a one-line setup card next to every packing PC: <em>Paper size = 80mm / 4×6", Scale = 100%, Margins = None, Headers/Footers = Off</em>. That single thirty-second setting keeps every ticket crisp, accurate, and free of stray URL lines across hundreds of daily shipments.</p>
<h2>Archiving Versioned Print Templates Cleanly</h2>
<p>Whenever updating store logo text, station identifiers, or gift-note disclaimers, save each exported <code>.spc</code> HTML snippet alongside its dated UTF-8 CSV backup and 90-day redacted share link. When onboarding a second location or seasonal warehouse temp, pasting one archived sample slip prints a spotless reference check in five seconds with zero software installation.</p>
<h2>Embedding Compact @page Print Buttons Inside Internal Tools</h2>
<p>Teams that already maintain an internal warehouse dashboard or franchise portal can place each exported <code>.spc</code> HTML block inside a sandboxed preview frame or pop-up print window triggered by a single <code>window.print()</code> button. Because the styling sits entirely inline inside the tiny snippet—without external stylesheets, CDN fonts, or JavaScript dependencies—printing still works during flaky Wi-Fi drops, warehouse firewall blocks, or upstream print-plugin outages. Always keep a visible <em>Test Print</em> button on the bench screen so new seasonal workers can verify paper alignment before lunch rush or holiday cutoffs hit.</p>
<p>Store managers who operate both retail front desks and wholesale pick tables benefit from naming each archived snippet by paper width and date, such as <code>kitchen-80mm-2026-q4.html</code> or <code>gift-4x6-no-price.html</code>. That plain naming convention lets any supervisor pull the exact right backup layout within seconds instead of hunting through email attachments or plugin settings menus during a busy shift.</p>
<h2>Why Avoiding Bitmaps &amp; Heavy Web Fonts Cuts Roll Wear</h2>
<p>Oversized black-box logos, gradients, and decorative web fonts look stylish on a laptop monitor yet burn excessive thermal energy across cheap direct-thermal heads. Dense black bands also smudge faster in warm kitchen passes, fade inside summer delivery trucks, and push page heights downward—adding dozens of extra millimeters per order ticket across high-volume shops. Stick to crisp dark monospace characters on pure white backgrounds, thin hairline rules, and concise item names so every ticket stays sharp, cool on the print head, and frugal on monthly roll budgets.</p>
<p><strong>Operational note:</strong> Exported HTML packing slips support fulfillment layout and testing only. They do not constitute statutory tax invoices, shipping carrier barcodes, or certified thermal printer drivers.</p>
`,
  htmlZh: `
<p>生成一张清晰好打的装箱单或后厨出餐条，根本不需要加载动辄几百 KB 的 PDF 生成库，也不用等待远程接口渲染。现代桌面和手机浏览器原生就能识别 CSS <code>@page</code> 物理纸张尺寸规则——用不到 1.2 KB 的纯静态 HTML，就能直接排出整齐利落的 58mm、80mm 与 4×6 英寸热敏打印单。</p>
<p>SlipPrintBench 输出的 <code>.spc</code> 零脚本打印模板专为等宽热敏纸优化：既可直接调用系统打印弹窗出纸，也方便放进内部后台文档或供应商沟通邮件，支持礼品单一键隐藏价格，且在离开浏览器前已彻底剔除任何内部成本字段。</p>

<h2>体积与核心网页性能指标对比</h2>
<p>对照 <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">核心网页性能（Core Web Vitals）建议</a>，看看纯静态 HTML 打印单相比重型方案的优势：</p>
<table>
<thead><tr><th>打印单实现方式</th><th>额外 JS 体积</th><th>渲染耗时</th><th>能否离线秒开</th><th>内部成本安全</th></tr></thead>
<tbody>
<tr><td>浏览器端 PDF 绘图库</td><td>320 – 650 KiB</td><td>350 – 900 ms</td><td>部分支持</td><td>可能夹带隐藏字段</td></tr>
<tr><td>外部托管打印 iframe</td><td>180+ KiB + 外部连接</td><td>400 – 1,500 ms</td><td>不能</td><td>受远程故障影响</td></tr>
<tr><td>静态 PNG 票据图片</td><td>0 KiB</td><td>低但文字易发虚</td><td>可以</td><td>难以复制和搜索</td></tr>
<tr><td>SlipPrintBench 零脚本卡</td><td><strong>0 KiB</strong></td><td><strong>瞬时（0 ms JS）</strong></td><td><strong>可以 — 矢量锐利</strong></td><td><strong>绝不写入成本数据</strong></td></tr>
</tbody>
</table>

<h2>对应真实热敏纸规格的 CSS @page 规则</h2>
<p>遵循 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@page" target="_blank" rel="noopener">MDN CSS @page 文档</a>，写明毫米级尺寸可以防止浏览器把窄条小票错印成一整张 A4 大白纸：</p>
<table>
<thead><tr><th>耗材规格</th><th>CSS <code>@page</code> 规则</th><th>预览最大宽度</th><th>边距设置说明</th></tr></thead>
<tbody>
<tr><td>58mm 咖啡纸卷</td><td><code>@page{size:58mm auto;margin:3mm}</code></td><td><code>220px</code></td><td>留 3mm 边距防贴边裁字</td></tr>
<tr><td>80mm 后厨纸卷</td><td><code>@page{size:80mm auto;margin:3mm}</code></td><td><code>300px</code></td><td>高度自动适应结尾即切纸</td></tr>
<tr><td>4×6 英寸不干胶标</td><td><code>@page{size:102mm 152mm;margin:3mm}</code></td><td><code>380px</code></td><td>固定尺寸贴合每张撕拉标</td></tr>
</tbody>
</table>
<p>连续卷纸务必使用 <code>auto</code> 高度，这样支持自适应纸长的打印驱动在最后一行附注结束就会停纸切刀，避免白白多打印出十几厘米空白热敏纸。</p>

<h2>模板自动内置的语义无障碍表格结构</h2>
<p>遵循 <a href="https://www.w3.org/WAI/tutorials/tables/" target="_blank" rel="noopener">W3C 表格无障碍指引</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table" target="_blank" rel="noopener">MDN 表格参考</a>，无论在热敏头、屏幕还是辅助读屏上都能清晰读出：</p>
<table>
<thead><tr><th>HTML 元素</th><th>打印用途</th><th>粗糙写法</th><th>本工具输出</th></tr></thead>
<tbody>
<tr><td>粗体标题行</td><td>店名与订单编号</td><td>脱离票框悬浮显示</td><td>完整置于虚线 <code>.spc</code> 框内</td></tr>
<tr><td>表头列定义</td><td>商品、工位、可选金额</td><td>用普通块级层错位模拟</td><td>合并细线标准表格</td></tr>
<tr><td>底部总计行</td><td>仅在显示价格时输出</td><td>礼品单忘删总计行</td><td>开启隐藏价格自动移除</td></tr>
<tr><td>虚线外边框</td><td>直观呈现撕纸边界</td><td>卡片内再套厚边框</td><td>清爽单层虚线框</td></tr>
</tbody>
</table>

<h2>礼品单隐藏价格与敏感卡号拦截</h2>
<p>打包最怕两件事：一是礼品单把售价露给收礼人，二是备注里不小心混进完整银行卡号。勾选隐藏价格后会彻底移走所有单价和总计行；同时 SP06 会参照 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 隐私保护标准</a> 拦截疑似 15 至 16 位卡号数字，票面措辞遵循 <a href="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business" target="_blank" rel="noopener">FTC 清晰商业披露原则</a>：</p>
<table>
<thead><tr><th>票面字段</th><th>普通订单</th><th>礼品订单（隐藏价格）</th><th>安全与体验作用</th></tr></thead>
<tbody>
<tr><td>店名与订单号</td><td>显示</td><td>显示</td><td>核对自提与快递箱号</td></tr>
<tr><td>数量与简短品名</td><td>显示</td><td>显示</td><td>按纸宽自动折行</td></tr>
<tr><td>打印工位标签</td><td>显示</td><td>显示</td><td>引导后厨或打包台</td></tr>
<tr><td>单价与总计金额</td><td>显示</td><td><strong>彻底移除</strong></td><td>保护礼赠隐私体验</td></tr>
<tr><td>卡号长数字 / 成本</td><td><strong>绝不显示</strong></td><td><strong>绝不显示</strong></td><td>SP06 实时风险告警</td></tr>
</tbody>
</table>

<h2>静动分工：轻量模板配合正式出单插件</h2>
<p>正式营业时的无人值守队列交给 <a href="https://woocommerce.com/products/automatic-order-printing-for-woocommerce/" target="_blank" rel="noopener">Automatic Order Printing</a> 或 <a href="https://woocommerce.com/products/print-invoices-packing-lists/" target="_blank" rel="noopener">Print Invoices and Packing Lists</a>，而样张测试、分店规范手册与应急手动出单则使用不足 2 KB 的 <code>.spc</code> 静态 HTML 模板。源表继续按 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 标准</a> 与 <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 防注入规则</a> 清理，配合 <a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener">成本参考指引</a> 与 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">公开收款费率</a> 管好总开支：</p>
<table>
<thead><tr><th>上线前自检</th><th>达标线</th><th>查看位置</th></tr></thead>
<tbody>
<tr><td>未压缩字节大小</td><td>低于 2,048 字节</td><td>第 4 页签 SP08 绿标</td></tr>
<tr><td>零脚本标签</td><td>0 处 script 代码</td><td>复制前检查代码框</td></tr>
<tr><td><code>@page</code> 尺寸准确</td><td>匹配目标纸卷毫米数</td><td>样式首行尺寸声明</td></tr>
<tr><td>非税控发票声明</td><td>默认展示在底部</td><td>第 4 页签 SP10 绿标</td></tr>
</tbody>
</table>
<h2>打包台电脑只需设置一次的浏览器打印选项</h2>
<p>首次用浏览器直接打印热敏纸时，默认会顺带打上网址、日期和页码，白白拉长两厘米。建议在每台打包台电脑旁贴一行提醒：<em>纸张选 80mm / 4×6 寸，缩放 100%，边距无，关闭页眉和页脚</em>。只需设置一次，后续上百张出货单都能保持利落干净。</p>
<h2>按版本留存模板，新店开张五分钟就能复制</h2>
<p>每次更新店名、工位标识或礼品附注，把导出的 HTML 代码和同日安全 CSV 以及 90 天脱敏简报放进同一文件夹。以后新开分店或旺季增聘兼职打包员，直接打开样张就能打出一张标准测试票，无需额外安装繁琐软件。</p>
<h2>把轻量 @page 模板放进内部打包台时的两个小细节</h2>
<p>不少门店本身就有内部订单网页或加盟商操作台。把导出的 <code>.spc</code> 静态片段放进独立预览框，再配一个普通的浏览器打印按钮，就能在店里断网波动、外网受限或自动打印插件临时维护时照常出纸。模板里没有任何外部字体、远程样式或脚本文件，打开速度接近瞬时，也不存在跨站加载失败的风险。建议在打包台界面保留一个显眼的“测试出纸”按钮，方便兼职同事在午高峰或大促截单前先打一张核对边距。</p>
<p>同时经营堂食前台、外卖窗口与批发打包桌的团队，还可以按纸宽和日期给模板文件起简单明了的名字，例如“后厨-80mm-2026Q4”或“礼品-4x6-隐价”。一旦某家分店更换新打印机或调整工位名称，店长几秒钟就能找对备用模板，不必在聊天记录或插件后台里翻找旧版本。</p>
<h2>少印大块黑图和花哨字体更能延长打印头寿命</h2>
<p>深色反白徽标、大面积色块和细碎装饰字体在电脑屏幕上显得精致，但在热敏打印头上一旦长时间加热，不仅出纸变慢、加速打印头老化，还会增加单张出单耗纸长度。热敏字迹在闷热后厨出餐口或夏季配送车厢里更容易发黑变花。改用纯白底色、深色等宽字体、简单细虚线和精炼商品短名，出纸清晰利落、字迹耐久，每月热敏纸卷和换头维护开支也会明显下降。</p>
<p><strong>使用边界说明：</strong>导出的 HTML 装箱单仅用于排版预览、测试与备货参考，不构成法定税控发票、承运商正式运单条码或打印驱动替代软件。</p>
`,
  faqsEn: [
    ['How large is the generated @page HTML slip?', 'A typical 4-item thermal slip or 4x6 packing list weighs roughly 950 to 1,450 bytes uncompressed—well below the 2 KB cap.'],
    ['Why include @page size rules inside the HTML snippet?', 'Explicit millimeter rules (58mm auto, 80mm auto, or 102mm 152mm) stop browsers from shrinking thermal slips onto A4/Letter sheets with giant wasted margins.'],
    ['Does hiding prices remove both line totals and footer subtotal?', 'Yes. When Hide Prices is enabled, the price column and footer total row disappear completely from both preview and HTML export.'],
    ['Will Chrome print URLs or dates on top of the slip?', 'Disable "Headers and footers" once in the browser print dialog so only your clean receipt content prints.'],
    ['Are internal COGS or card numbers included in exported HTML?', 'No. COGS are never modeled inside the template, and SP06 warns immediately if any 15–16 digit card-like sequence appears in text fields.'],
    ['Can this HTML snippet be used offline without internet?', 'Yes. It uses zero external CSS, fonts, scripts, or images, so it renders instantaneously inside any local browser tab.'],
  ],
  faqsZh: [
    ['导出的 @page HTML 打印单体积有多大？', '包含 4 件商品、工位与附注的完整打印单未压缩通常在 950 至 1,450 字节之间，远低于 2 KB 上限。'],
    ['为什么要把 @page 纸张尺寸写进代码里？', '写明 58mm auto、80mm auto 或 102mm 152mm 可以防止浏览器误把窄条热敏票缩印到整张 A4 白纸上浪费纸张。'],
    ['勾选隐藏价格后会把底部总计也一起删掉吗？', '会。开启后单价列与底部总计行会从预览和导出 HTML 里一并彻底移除，适合礼品订单。'],
    ['为什么浏览器打印出来顶部带着网址和日期？', '首次打印时在弹窗里取消勾选“页眉和页脚”即可，设置一次后面就会自动记住。'],
    ['导出代码里会不会包含内部成本或敏感卡号？', '不会。模板不含任何内部成本字段，SP06 还会自动检测并预警 15 至 16 位疑似卡号长数字。'],
    ['没有网络时能直接打开打印吗？', '可以。零外部样式、字体、脚本与图片依赖，断网环境下打开本地文件也能瞬间渲染。'],
  ],
};
