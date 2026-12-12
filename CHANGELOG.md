English | [简体中文](CHANGELOG.zh-CN.md)

# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/), and entries follow the repository's commit convention (`feat` / `fix` / `refactor` / `perf`).

## [Unreleased]

### Changed

- Unified every in-house namespace onto the `http://anyilanxin.com/orcheng/schema/<domain>/<version>` scheme: the BPMN extension namespace is now `http://anyilanxin.com/orcheng/schema/bpmn/1.0`; the DMN extension namespace is `http://anyilanxin.com/orcheng/schema/dmn/1.0` (the engine-side and modeler-side forms previously diverged — they now agree, so orcheng-prefixed DMN attributes survive the modeler-to-engine round trip); the default DMN target namespace is `http://anyilanxin.com/orcheng/schema/dmn`; the modeler marker namespace is `http://anyilanxin.com/orcheng/schema/modeler/1.0`; and the element-templates JSON schema `$id` is `http://anyilanxin.com/orcheng/schema/element-templates/1.0`. Standard OMG and bpmn.io namespaces are untouched. Documents carrying the previous in-house namespace forms are no longer recognized.
- All publishable packages bumped to the unified `2026.12.3` (supersedes the 2026.12.2 line; the seven packages with content changes are the two moddle descriptors, the JSON schema, dmn-js, dmn-js-toolbar, linting and bpmn-js).
- Project renamed **Kunpeng → Orcheng** throughout: the npm scope `@kunpeng-io/*` is now `@orcheng/*` (published packages resume from a unified `2026.12.2`), and package names carrying the brand follow suit — `@orcheng/orcheng-bpmn-moddle`, `@orcheng/orcheng-dmn-moddle`, `@orcheng/bpmnlint-plugin-orcheng-compat`, and `@orcheng/bpm-i18n` (the i18n package published under its current repository name). The old `@kunpeng-io` scope is left frozen on npm.
- BPMN / DMN extension namespace moved from `http://anyilanxin.com/schema/kunpeng/1.0` to `http://anyilanxin.com/schema/orcheng/1.0` (attribute prefix `orcheng:`), aligned with the engine side. Diagrams exported by earlier versions are no longer recognized by the new toolchain.
- Internal renames across the codebase: class and module names, file and directory names, identifiers, i18n strings and documentation all drop the old brand in favor of Orcheng.

## [0.1.0] - 2026-10-23

Initial release: a web-based BPMN 2.0 modeling toolchain — a full-featured process modeler plus metamodel extensions, properties panels, a FEEL expression toolchain and Vue 3 integration examples, managed as a pnpm + turbo monorepo.

### Added

**Modeler core**

- BPMN 2.0 modeler / viewer core (`@orcheng/bpmn-js`): events, tasks, gateways, subprocesses, pools & lanes, connections and labels
- Three instantiation flavors — `Modeler` (full modeling), `NavigatedViewer` (read-only + canvas navigation), `Viewer` (pure viewing); editing services are wired per flavor, so programmatic paths are restricted as well, not just the UI
- Preview / edit modes — `mode: 'preview'` option or runtime `modeler.setMode('preview')`, with a `mode.changed` event for host UI sync
- Element colors — `modeling.setColor`, stored as `bioc:fill` / `bioc:stroke` DI attributes and round-tripped through XML
- Horizontal / vertical layout — switch the whole model between horizontal and vertical pools with a single command, XML round-trip stable
- Undo / redo, connection and label editing, standard BPMN 2.0 XML import / export round-trip, and SVG export
- Built-in Chinese (zh-CN) UI; injectable dictionaries for any language
- Model utilities as public exports — `is` / `isAny` / `getBusinessObject` / `getLabel` / `setLabel` and friends
- Self-contained ESM / CJS bundles with complete TypeScript declarations — usable in Node and bundlers out of the box

**Metamodels & namespaces**

- Orcheng BPMN extension metamodel shipped built-in (`@orcheng/orcheng-bpmn-moddle`); further business namespaces injectable via `moddleExtensions`, round-trip lossless
- BPMN semantic model extensions (`@orcheng/bpmn-moddle`)

**Properties panel & templates**

- BPMN properties panel (`@orcheng/bpmn-js-properties-panel`) on a shared properties-panel foundation (`@orcheng/properties-panel`)
- Element templates (`@orcheng/bpmn-js-element-templates`) with JSON schema and validator packages (`@orcheng/element-templates-json-schema`, `@orcheng/element-templates-validator`)
- Process variable extraction (`@orcheng/extract-process-variables`)
- Behavior extensions and linting integration (`@orcheng/bpmn-js-behaviors`, `@orcheng/linting`)

**Expression toolchain**

- FEEL expression toolchain: analyzer, builtins, editor and lint (`@orcheng/expression-analyzer`, `-builtins`, `-editor`, `-lint`)
- Expression language support and Lezer grammar (`@orcheng/lang-expression`, `@orcheng/lezer-expression`)

**Examples & repository**

- Vue 3 integration example — toolbar, properties panel, element colors, import / export
- pnpm + turbo monorepo (workspace `packages/*/*` + `examples/*`), Vite lib builds, TypeScript type checks, and a Node smoke test of the built artifacts (`pnpm smoke`)
- Bilingual `docs/user-guide/` index reserved as the home for upcoming how-to guides (one `topic.md` / `topic.zh-CN.md` pair per topic; each guide is brief prose plus pointers to the full files and directories)
- Dual licensing: the modeler core (`@orcheng/bpmn-js`) under GPL-2.0-only WITH CLASSPATH-EXCEPTION-2.0, all remaining packages (including `@orcheng/orcheng-bpmn-moddle`) under MIT
- License layout: short root `LICENSE` + `NOTICE` + full texts under `licenses/`; the modeler core carries its own `LICENSE` + `NOTICE` + `licenses/` set, and every npm package ships its own `LICENSE`
