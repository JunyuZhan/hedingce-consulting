# 变更记录

## 2026-12-24
- 主导航「联系我们」CTA 触控目标达标切片：桌面端 `.nav-contact` 此前被 `min-height: 44px !important` 限制为 96×44px，与「按钮 ≥48px」企业级验收线不符（五页各 1 项，HEAD 已存在，2026-12-23 验收记录已标注）。现仅将 `assets/css/site.css` 中该条改为 `min-height: 48px !important`，不改变描边样式、配色、字号、内边距、页头高度与其他导航链接；移动端菜单内该链接原本即为 51px，不受影响。仅改一个 CSS 声明，未新增内容、未发送或保存数据、未重构。
- 参考研究与决策（先研究真实页面并实测头部几何，再改码）：①BCG About 页（1440px 实测：页头 73px、普通导航项 40px，而正文主 CTA「CONTACT US」为 185×48px、3px 描边）——借鉴「按钮型 CTA 的 48px 命中高度独立于普通导航链接高度，靠描边而非放大文字建立层级」，不适用其亮绿填充、3px 粗边、巨型菜单与登录入口（与 HDC 克制品牌及静态五页范围不符）。②Roland Berger Insights / Contact 页（实测：页头 104px，主导航文字高 29px，但「Contact Us」入口命中区为 48px）——借鉴「联系入口保持完整 48px 命中区，即使周边导航更轻」，不适用其红色 Jobs 徽标、语言切换与多级下拉（本站无对应内容）。③Kearney Contact 页（实测：页头 73px，「Contact」为 54×16 的纯文字导航链接，联系动作落在正文）——借鉴「纯文字链接与描边 CTA 均可成立，但本站已选描边 CTA，故补齐命中区而非移除 CTA」，不适用其毛玻璃吸顶页头、行业mega导航与搜索浮层。Bain 在浏览器实测中触发 Cloudflare 拦截、The Met 触发 Vercel 安全检查，未纳入定量结论。
- 验收（Playwright + 本地 Chrome）：失败测试先复现缺陷（五页 × 1440px `.nav-contact` 96×44 共 5 项 FAIL，15/20 PASS）→ 修复后 20/20 PASS（桌面 96×48，移动菜单内 51px）；全量审计 121 项 PASS、0 失败（五页 × 320/390/768/1440 横向溢出 0、触控目标不达标 0、资源与运行错误 0、图片失效 0；键盘菜单 5/5；表单摘要生成与复制正常、status 播报正常、不写 localStorage、无 POST；深链焦点、meta 唯一性、打印 PDF 5/5 均通过）；`node --check assets/js/site.js` 通过；1440px 头部截图与 390px 页面截图目视检查无回归。
- 部署状态：上一轮阻塞的 `9ec7805`（渐进增强滚动显现）已于本日恢复系统 CA 后推送上线；本切片随后提交推送并确认 Pages built。

## 2026-12-23
- 渐进增强的滚动显现切片：此前 `site.css` 将 `.reveal` 无条件设为 `opacity: 0`，仅靠 JS 的 IntersectionObserver 添加 `.is-visible` 才能显示，导致禁用 JavaScript、`site.js` 加载失败或 `IntersectionObserver` 不可用时，首页 18 处、服务页 5 处、关于页 8 处正文区块完全不可见；且 `threshold: 0.12` 在窄屏高元素上可能长期不触发。现改为仅由 JS 对首屏以下的区块添加 `.is-pending` 并启动观察器（阈值降为 0.01），首屏内区块立即标记 `.is-visible` 以避免闪烁；过渡只定义在 `.is-pending.is-visible` 上，避免出现先淡出再淡入的无谓动效；`prefers-reduced-motion` 与打印规则同步收紧选择器。仅改 `assets/css/site.css` 与 `assets/js/site.js`，未新增内容、未发送或保存数据、未重构其他模块。
- 参考研究与决策：①BCG Publications 与《AI in Auto Sales》文章页——全文以静态文本层级（标题、Key Takeaways、分节）完整可读，无需客户端脚本才能获取正文；借鉴“基础内容默认可见、增强效果只作叠加”，不适用其 Exhibit 图表、视频、筛选与 CMS 个性化（本站为静态五页且不发布图表或研究数据）。②Roland Berger Insights——“Load More”叠加在已完整呈现的研究列表之上，核心内容先于交互存在；借鉴“交互不承载内容可见性”，不适用其订阅弹窗与分页加载（本站条目少、无后端）。③The Met Collection 藏品页——Skip to main content 与完整静态藏品文本/链接；借鉴“动效与客户端能力绝不成为阅读前提”，不适用其 53 万件藏品检索与图像 CDN。④Bain Insights 的 Skip to Content 与编辑式列表同属该原则，不适用其 CMS 模板。McKinsey 仍返回 Access Denied，未纳入。
- 验收（Playwright + 本地 Chrome）：失败测试先复现缺陷（禁用 JS / 阻断 site.js / 移除 IntersectionObserver 三类共 9 条 FAIL，隐藏区块 18/5/8）→ 修复后 20/20 PASS；正常 JS 下滚动显现仍工作（首屏 0 闪烁，滚动后 18/18 可见），`prefers-reduced-motion` 下 0 隐藏；五页 × 320/390/768/1440 横向溢出 0、资源/运行错误 0、图片失效 0；键盘菜单 5/5；表单摘要生成与复制正常、status 播报正常、localStorage/sessionStorage 未写入、无 POST；深链焦点、meta 唯一性、打印 PDF 5/5 均通过；`node --check assets/js/site.js` 通过；桌面/移动/无脚本截图目视检查通过。
- 验收发现（既有问题，未在本切片修改）：桌面 1440px 下 `.nav-contact` 为 44px 高，若按“按钮 ≥48px”严格判定，五页各 1 项不达标；该项在 HEAD 中已存在，与本次改动无关，留待独立切片处理。

## 2026-12-22
- 锚点导航焦点管理切片（WCAG 2.4.3 / 2.4.1）：站内跳转链接（页脚 `#strategy`、`#growth` 等，以及跳转主内容 `#main`）此前只滚动、不转移焦点，键盘与屏幕阅读器用户仍停在 `<body>`，失去所处位置。在 `assets/js/site.js` 新增 `focusFragment()`：解析 `location.hash`，为目标元素补 `tabindex="-1"` 后以 `focus({ preventScroll: true })` 转移焦点，并在 `DOMContentLoaded` 与 `hashchange` 两个时点触发（覆盖直接加载深链、同页锚点点击、跳转链接键盘激活三条路径）。仅改 `site.js` 一个文件，不改变"只生成并复制、不发送不保存"约束，未新增任何内容。
- 参考研究与决策：①BCG Publications（洞察流出每条为可深链的独立目的地）——借鉴"深链须把用户精确落到所选条目"，不适用其 JS 筛选、Cookie 条与个性化（本站静态无后端）；②Bain Insights 的 Skip to Content——借鉴"跳转链接须转移焦点而非仅滚动"，不适用其 CMS 模板与文章载荷；③Kearney Insights 的 Skip to main content 与结构化锚点——同一焦点落点原则，不适用其搜索/筛选 UI 与统计脚本。McKinsey 仍被 CDN 拒绝（Access Denied，与 2026-12-19 记录一致），未纳入、未以其他来源替代。
- 验收（Playwright + 本地 Chrome）：失败测试先复现缺陷（5 条深链 `focusIsTarget` 全 false、目标不可聚焦 → 修复后 5/5 PASS）；同页锚点点击与跳转链接键盘激活均落到目标且 `tabindex=-1`；焦点目标 `:focus-visible` 为 true、2px 实线金色焦点环可见；五页 × 320/390/768/1440 横向溢出 0、触控目标不达标 0、资源/运行时错误 0；键盘菜单 5/5；表单仅生成摘要不写 localStorage、状态播报正常；打印 PDF 5/5；五页唯一 H1/title/desc/canonical、lang=zh-CN；`node --check assets/js/site.js` 通过；桌面/移动/焦点态截图目视检查通过。

## 2026-12-21
- 表单状态消息可访问性切片（WCAG 4.1.3）：联系页新增始终存在于 DOM、视觉隐藏但辅助技术可读的 `#form-status`（`role="status" aria-live="polite"`），取代原先挂在初始 `hidden` 结果容器上、播报不可靠的 `aria-live`。生成摘要与复制成功/失败时在稳定节点写入简短确认文案；复制按钮原有视觉反馈保留。仅改 `contact/index.html` 与 `assets/js/site.js`，不改变"只生成并复制、不发送不保存"约束，未新增任何内容。
- 参考研究与决策：①Kearney 联系表单（真实咨询机构）——其必填项星号与提交条款说明体现"反馈文案需与操作结果一一对应"，借鉴为本切片的确认/失败文案；不适用其邮件订阅与后端提交逻辑（本站无后端、不发送）。②GOV.UK Design System Error Summary——借鉴其"状态变化必须可被辅助技术可靠播报、文案一致、必要时移动焦点"原则，采用稳定预置的 live region；不适用其重量级错误汇总组件（本站表单无服务端错误）。③Bain Insights 与 The Met 藏品搜索——编辑式列表与结果呈现节奏，本切片不涉及内容排版，故不适用。
- 验收（Playwright + 本地 Chrome）：失败测试先复现缺陷（稳定播报节点 `stableExists=false` → 修复后 PASS）；五页 × 320/390/768/1440 横向溢出 0、触控目标不达标 0、资源/运行时错误 0；键盘菜单 5/5（焦点进入与返回、Esc 关闭）；表单稳定状态节点初始存在且非 hidden、不在隐藏祖先内、`polite+status`、提交与复制后文案均更新、localStorage 未写入；打印 PDF 5/5；五页唯一 H1/title/desc/canonical、lang=zh-CN；`node --check` 通过；桌面/移动截图目视检查通过。

## 2026-12-20
- 触控目标达标切片：将 `site.css` 中菜单按钮 `.menu-toggle`（46→48px）与复制按钮 `.copy-button`（min-height 46→48px）调整至企业级验收线（按钮 ≥48px）。重建版上线后仍遗留这两个按钮为 46px，本切片修正。
- 验收（Playwright + 本地 Chrome）：五页 × 320/390/768/1440px 横向溢出 0、触控目标不达标 0、资源/运行时错误 0；键盘菜单 5/5 通过，表单摘要生成且不写入 localStorage，打印 PDF 5/5 生成；五页唯一 H1/title/description/canonical、lang 正确；`node --check assets/js/site.js` 通过；桌面/移动/打印截图目视检查通过。

## 2026-12-19
- 官网完全重建：以 Stitch 新版为风格与结构基线，放弃像素级复刻；五页统一为 HDC 共笔字母标、深靛蓝与哑光金的编辑简报式设计系统。
- 重写首页、服务、案例、关于、联系页及共享 CSS/JS；首页增加四项咨询实践、典型议题、四步方法与观点区，二级页按真实内容边界重新组织。
- 新增 `DESIGN.md` 记录参考来源、设计变量、组件、响应式与可访问性规则；`PRODUCT.md` 增加五页内容契约，明确拒绝 Stitch 中未确认的并购、合伙人、办公室、邮箱与研究数据。
- 验证通过：5 页 × 320/390/768/1440px 共 20 组检查，横向溢出 0、无效触控目标 0、图片失败 0、运行错误 0；移动菜单与表单正常/异常行为均通过。
- 打印/PDF 友好切片：在 `site.css` 与 `home.css` 增加 `@media print`，五页可干净打印为 A4；隐藏导航/菜单/跳转链接与按钮、保留正文与标题层级、标题避免跨页断裂、卡片/列表 `break-inside: avoid`、正文 `orphans/widows: 3`；首页绝对定位画布在打印时展平为阅读流，图片说明改为静态深色文字。参考 Bain 洞察详情页、BCG 出版物列表、The Met 藏品页（McKinsey 被 CDN 拒绝）。未编造任何内容，联系表单打印时隐藏输入、保留“待补充”与不发送说明。
- 建立企业级迭代约束与每日自动开发任务；每轮先研究真实参考，再完成一个可验证切片。
- 五页补齐 canonical、Open Graph、Twitter Card 与结构化数据；首页增加 ProfessionalService / WebSite，二级页增加 BreadcrumbList。
- 新增品牌化 404 页面，移动端实际渲染检查通过。
- 元数据审计：五页均具备唯一 canonical、7 项 OG 标签、有效 JSON-LD 与唯一 H1；JS 语法检查通过。
- 补齐移动端触控目标：文字链接与导航 ≥44px，按钮与表单控件 ≥48px，输入字号 16px。
- 菜单增加 Esc 关闭、点击外部关闭、打开后聚焦首项、关闭后焦点返回与跨断点重置。
- 五页 × 320/390/768px 共 15 组检查通过：横向溢出 0、菜单行为失败 0、小于 44px 的可见触控目标 0。
- 提交 `c24622a`，GitHub Pages 已构建并确认线上资源包含更新。

## 2026-12-18
- 完成五页静态企业官网并部署至 GitHub Pages。
- 采用“编辑简报”方向：白底、宋体大标题、严格网格、黑白建筑影像、深靛蓝与哑光金。
- 内容覆盖战略管理、风险管理、组织效能、安全环保咨询；未编造客户、业绩、资质或联系方式。
- 联系页提供沟通摘要生成与复制功能，不发送或保存表单数据。
