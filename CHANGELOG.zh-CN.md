[English](CHANGELOG.md) | 简体中文

# 更新日志

本文件记录项目的所有显著变更。格式遵循 [Keep a Changelog](https://keepachangelog.com/)，条目与仓库提交约定一致（`feat` / `fix` / `refactor` / `perf`）。

## [Unreleased]

### Changed

- 全线统一自有命名空间为 `http://anyilanxin.com/orcheng/schema/<域>/<版本>` 形态：BPMN 扩展命名空间为 `http://anyilanxin.com/orcheng/schema/bpmn/1.0`；DMN 扩展命名空间为 `http://anyilanxin.com/orcheng/schema/dmn/1.0`（引擎侧与建模器侧此前形态不一致——现已归一，orcheng 前缀的 DMN 扩展属性可跨建模器-引擎往返保留）；DMN 新建文档缺省 targetNamespace 为 `http://anyilanxin.com/orcheng/schema/dmn`；modeler 标记命名空间为 `http://anyilanxin.com/orcheng/schema/modeler/1.0`；element-templates JSON schema 的 `$id` 为 `http://anyilanxin.com/orcheng/schema/element-templates/1.0`。OMG 与 bpmn.io 标准命名空间不动。携带旧自有命名空间的文档不再被识别。
- 全部可发布包统一升版 `2026.12.3`（取代 2026.12.2 线；内容实质变更的七包为两个 moddle 描述符、JSON schema、dmn-js、dmn-js-toolbar、linting 与 bpmn-js）。
- 项目全量改名 **Kunpeng → Orcheng**：npm 作用域由 `@kunpeng-io/*` 换为 `@orcheng/*`（发布包版本统一自 `2026.12.2` 重新起版），携带品牌词的包名同步直换——`@orcheng/orcheng-bpmn-moddle`、`@orcheng/orcheng-dmn-moddle`、`@orcheng/bpmnlint-plugin-orcheng-compat`、`@orcheng/bpm-i18n`（i18n 包按仓内现行名发布）；旧 `@kunpeng-io` 作用域在 npm 上冻结不再维护。
- BPMN / DMN 扩展命名空间由 `http://anyilanxin.com/schema/kunpeng/1.0` 换为 `http://anyilanxin.com/schema/orcheng/1.0`（属性前缀 `orcheng:`），与引擎侧对齐；旧版本导出的流程图不再被新工具链识别。
- 仓内全量同步改名：类与模块名、文件与目录名、标识符、i18n 文案与文档中的旧品牌词统一换为 Orcheng。

## [0.1.0] - 2026-10-23

首个发布版本：Web 端 BPMN 2.0 建模工具链——功能完整的流程建模器，配套元模型扩展、属性面板、FEEL 表达式工具链与 Vue 3 集成示例，以 pnpm + turbo monorepo 管理。

### 新增

**建模器内核**

- BPMN 2.0 建模器 / 查看器内核（`@orcheng/bpmn-js`）：事件、任务、网关、子流程、池与泳道、连线与标注
- 三种实例化形态——`Modeler`（完整建模）、`NavigatedViewer`（只读 + 画布导航）、`Viewer`（纯查看）；编辑类服务按形态装配，程序化路径同样受限，不只是 UI 隐藏
- 预览 / 编辑双模式——构造项 `mode: 'preview'` 或运行期 `modeler.setMode('preview')`，`mode.changed` 事件供宿主 UI 联动
- 元素颜色——`modeling.setColor`，存 DI 属性 `bioc:fill` / `bioc:stroke` 随 XML 往返
- 水平 / 垂直布局——单命令全模型水平垂直切换，XML 往返稳定
- 撤销重做、连线与标注编辑、标准 BPMN 2.0 XML 导入导出往返、SVG 导出
- 内置中文（zh-CN）界面；可注入任意语言字典
- 模型工具函数公开导出——`is` / `isAny` / `getBusinessObject` / `getLabel` / `setLabel` 等
- ESM / CJS 双格式自包含产物 + 完整类型声明，Node 与打包器开箱即用

**元模型与命名空间**

- orcheng BPMN 扩展元模型内置（`@orcheng/orcheng-bpmn-moddle`）；其他业务命名空间经 `moddleExtensions` 注入，往返无损
- BPMN 语义模型扩展（`@orcheng/bpmn-moddle`）

**属性面板与模板**

- BPMN 属性面板（`@orcheng/bpmn-js-properties-panel`），基于通用属性面板基座（`@orcheng/properties-panel`）
- 元素模板（`@orcheng/bpmn-js-element-templates`），配套 JSON Schema 与校验包（`@orcheng/element-templates-json-schema`、`@orcheng/element-templates-validator`）
- 流程变量提取（`@orcheng/extract-process-variables`）
- 行为扩展与校验集成（`@orcheng/bpmn-js-behaviors`、`@orcheng/linting`）

**表达式工具链**

- FEEL 表达式工具链：解析 / 内建函数 / 编辑器 / 校验（`@orcheng/expression-analyzer`、`-builtins`、`-editor`、`-lint`）
- 表达式语言支持与 Lezer 语法（`@orcheng/lang-expression`、`@orcheng/lezer-expression`）

**示例与仓库**

- Vue 3 集成示例——工具栏、属性面板、元素颜色、导入导出
- pnpm + turbo monorepo（workspace `packages/*/*` + `examples/*`）、Vite 组件库构建、TypeScript 类型检查、产物 Node 冒烟（`pnpm smoke`）
- 双语 `docs/user-guide/` 指南索引目录预留（后续指南按 `topic.md` / `topic.zh-CN.md` 成对落地；写法为简要文字说明 + 指引阅读完整文件 / 目录）
- 双许可体系：建模器内核（`@orcheng/bpmn-js`）GPL-2.0-only WITH CLASSPATH-EXCEPTION-2.0，其余包（含 `@orcheng/orcheng-bpmn-moddle`）全部 MIT
- 协议文件布局：根 `LICENSE` 简短声明 + `NOTICE` 版权归属 + `licenses/` 集中存放协议全文；建模器内核随包分发自有 `LICENSE` + `NOTICE` + `licenses/` 组合，各 npm 包随包分发自己的 `LICENSE`
