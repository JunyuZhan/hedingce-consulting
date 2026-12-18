# 合鼎策官网协作约束

## 项目真相
- 主体：贵州合鼎策企业管理咨询有限公司。
- 公开仓库：`JunyuZhan/hedingce-consulting`；分支 `main`；Pages：`https://junyuzhan.github.io/hedingce-consulting/`。
- 静态五页：首页、服务、典型议题、关于、联系。无后端；联系表单只生成并复制沟通摘要，不发送、不保存数据。
- 电话、邮箱、团队、资质、客户案例、业绩数据未提供时必须保持“待补充”或删除，禁止编造。

## 设计方法
- 不允许闭门造车。每次实质 UI/UX 改动前，至少研究 2–3 个真实参考页面，记录可借鉴的具体决策与不适用原因。
- 优先参考：McKinsey、Bain、BCG、Roland Berger、Kearney 的咨询官网，以及 The Met / MoMA 等文化机构的编辑式排版。
- 设计系统以 `assets/css/site.css` 为唯一全局事实源；首页专用布局在 `assets/css/home.css`。禁止用临时覆盖样式修单页。
- 保留既有品牌：深靛蓝 `#16274F`、哑光金 `#B8955A`、宋体标题、零圆角、无阴影、克制动效。

## 企业级验收线
- 320 / 390 / 768 / 1440px 无横向溢出；移动触控目标 ≥44px，按钮与表单控件 ≥48px。
- 每页唯一 H1、唯一 title、描述性 meta description、语义化地标、可见焦点、键盘可完成菜单与表单。
- 本地链接、图片、CSS、JS 无失效；`node --check assets/js/site.js` 通过。
- 图片有宽高与合适 alt；首屏图不懒加载；不引入未要求的第三方脚本。
- 修改后必须本地实际渲染并检查；部署后必须确认 Pages `built`，线上五页与更新资源 HTTP 200。

## 发布纪律
- 每次只完成一个可独立验收的切片，不批量重排全站，不顺手重构。
- 提交信息说明用户价值；只提交与当前切片相关文件。
- 更新 `CHANGELOG.md` 与 `.workbuddy/memory/YYYY-MM-DD.md`。
- 不删除 `.workbuddy`；不覆盖用户未提交的无关改动。
