/*
 * Copyright (c) 2026 anyilanxin zxh (anyilanxin@aliyun.com). All rights reserved.
 * SPDX-License-Identifier: GPL-2.0-only WITH CLASSPATH-EXCEPTION-2.0
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * This code is free software; you can redistribute it and/or modify it
 * under the terms of the GNU General Public License version 2 only, as
 * published by the Free Software Foundation.  The copyright holder designates
 * this particular file as subject to the "Classpath" exception as provided
 * in the LICENSE file and directories/ that accompany this code.
 *
 * This code is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or
 * FITNESS FOR A PARTICULAR PURPOSE.  See the GNU General Public License
 * version 2 for more details (a copy is included in the licenses/ directory
 * that accompanied this code).
 *
 * You should have received a copy of the GNU General Public License version
 * 2 along with this work; if not, write to the Free Software Foundation,
 * Inc., 51 Franklin St, Fifth Floor, Boston, MA 02110-1301 USA.
 */
/**
 * 连接器模版 JSON 编辑器（Monaco），编辑体验对齐 element-template-playground：
 * - 绑 @orcheng/element-templates-json-schema：JSON Schema 校验（红波浪线 + hover 提示）
 *   与结构补全（属性名/枚举值/绑定类型），schema 本体随包内联、不依赖网络；
 * - Monaco 内建右键「格式化文档」/ formatOnPaste / 折叠 / 行列号；
 * - properties 数组根级提供 orcheng 绑定类型片段补全（见 suggestions.ts）；
 * - 容器内粘贴图片自动写入 icon.contents 并格式化（playground 同款行为）。
 * monaco-editor 为 peer 依赖：宿主负责装配 Monaco worker 与引入编辑器样式，
 * 本包只接线 JSON 语言能力（setDiagnosticsOptions / registerCompletionItemProvider）。
 */
import schema from '@orcheng/element-templates-json-schema/resources/schema.json';
import * as monaco from 'monaco-editor';

import { registerTemplateSuggestions } from './suggestions';

/** 0.58 起 monaco 根入口直接导出 JSON 语言服务命名空间（typing 链：
 *  esm/vs/index.d.ts → languages/features/json/register.d.ts），
 *  旧的 monaco.languages.json 已移除（editor.api.d.ts 仅剩 deprecated 占位）。 */
const { jsonDefaults } = monaco.json;

/** schema 标识 URI：与模版 $schema 声明一致的 unpkg 发布地址 */
const SCHEMA_URI =
  'https://unpkg.com/@orcheng/element-templates-json-schema@2026.12.3/resources/schema.json';

/** 旧版模版常见的 $schema 别名（上游 camunda 路径习惯），同样映射到内联 schema */
const LEGACY_SCHEMA_URI =
  'https://unpkg.com/@orcheng/element-templates-json-schema@2026.12.3/schema/element-template.json';

/** 所有编辑器实例共用同一模型 URI：fileMatch 一次注册即可覆盖全部实例 */
const MODEL_URI = 'anyi://connector/element-template.json';

let jsonLanguageReady = false;

/** JSON 语言能力只装配一次（jsonDefaults 为 Monaco 全局单例） */
function ensureJsonLanguage(): void {
  if (jsonLanguageReady) {
    return;
  }
  jsonLanguageReady = true;
  jsonDefaults.setDiagnosticsOptions({
    validate: true,
    allowComments: false,
    schemas: [SCHEMA_URI, LEGACY_SCHEMA_URI].map((uri) => ({
      uri,
      fileMatch: [MODEL_URI],
      schema,
    })),
  });
  registerTemplateSuggestions(monaco);
}

export interface ElementTemplateEditorConfig {
  container: HTMLElement;
  /** 初始 JSON 文本 */
  value?: string;
  /** 文本变化回调（含程序性写入） */
  onChange?: (text: string) => void;
  /** 容器内粘贴图片时写入 icon.contents（默认开启） */
  pasteImage?: boolean;
  dark?: boolean;
  readOnly?: boolean;
}

export interface ElementTemplateEditor {
  setValue(text: string): void;
  getValue(): string;
  setDark(dark: boolean): void;
  setReadOnly(readOnly: boolean): void;
  /** 执行 Monaco 内建「格式化文档」动作（与右键菜单同款） */
  format(): void;
  focus(): void;
  destroy(): void;
}

export function createElementTemplateEditor(
  config: ElementTemplateEditorConfig,
): ElementTemplateEditor {
  ensureJsonLanguage();

  const {
    container,
    value = '',
    onChange,
    pasteImage = true,
    dark = false,
    readOnly = false,
  } = config;

  const model = monaco.editor.createModel(
    value,
    'json',
    monaco.Uri.parse(MODEL_URI),
  );
  const editor = monaco.editor.create(container, {
    model,
    automaticLayout: true,
    formatOnPaste: true,
    folding: true,
    lineNumbers: 'on',
    minimap: { enabled: false },
    tabSize: 2,
    insertSpaces: true,
    fontSize: 13,
    wordWrap: 'on',
    scrollBeyondLastLine: false,
    readOnly,
    theme: dark ? 'vs-dark' : 'vs',
  });

  const changeListener = editor.onDidChangeModelContent(() =>
    onChange?.(model.getValue()),
  );
  const disposePaste = pasteImage
    ? installIconPaste(
        container,
        () => model.getValue(),
        (text) => {
          model.setValue(text);
          void editor.getAction('editor.action.formatDocument')?.run();
        },
      )
    : () => {};

  return {
    setValue(text) {
      if (model.getValue() !== text) {
        model.setValue(text);
      }
    },
    getValue: () => model.getValue(),
    setDark(nextDark) {
      monaco.editor.setTheme(nextDark ? 'vs-dark' : 'vs');
    },
    setReadOnly(nextReadOnly) {
      editor.updateOptions({ readOnly: nextReadOnly });
    },
    format() {
      void editor.getAction('editor.action.formatDocument')?.run();
    },
    focus() {
      editor.focus();
    },
    destroy() {
      disposePaste();
      changeListener.dispose();
      model.dispose();
      editor.dispose();
    },
  };
}

/** 容器粘贴拦截：剪贴板里的图片文件 → 读 data URL → 写入 icon.contents（playground 同款） */
function installIconPaste(
  container: HTMLElement,
  getValue: () => string,
  apply: (text: string) => void,
): () => void {
  const onPaste = (event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) {
      return;
    }
    for (const item of Array.from(items)) {
      if (item.kind !== 'file' || !item.type.startsWith('image/')) {
        continue;
      }
      const file = item.getAsFile();
      if (!file) {
        continue;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(getValue()) as Record<string, unknown>;
          parsed.icon = { contents: String(reader.result) };
          apply(JSON.stringify(parsed, null, 2));
        } catch {
          // 当前 JSON 不是合法对象：忽略本次粘贴图标
        }
      };
      reader.readAsDataURL(file);
      event.preventDefault();
      event.stopPropagation();
      return;
    }
  };
  container.addEventListener('paste', onPaste);
  return () => container.removeEventListener('paste', onPaste);
}
