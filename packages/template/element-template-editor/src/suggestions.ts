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
 * properties 数组根级的绑定类型片段补全（element-template-playground 同款体验，
 * 片段按 orcheng 绑定类型表编写）：在 "properties" 数组内、嵌套层数为 1 时触发；
 * 非末位属性自动补逗号。绑定类型枚举与 @orcheng/element-templates-json-schema
 * definitions.properties 对齐（property / orcheng:property / orcheng:input /
 * orcheng:output / orcheng:taskHeader / orcheng:taskDefinition:type）。
 */
import type * as monaco from 'monaco-editor';

const OPENING_BRACKETS = ['{', '['];
const CLOSING_BRACKETS = ['}', ']'];

/** 光标前文本是否处于 "properties" 数组的根级（嵌套层数为 1） */
function isInPropertiesRoot(textUntilPosition: string): boolean {
  const match = /"properties"[\s\S]*?$/.exec(textUntilPosition);
  if (!match) {
    return false;
  }
  const properties = textUntilPosition.slice(match.index);
  let nestingLevel = 0;
  for (const char of properties) {
    if (OPENING_BRACKETS.includes(char)) {
      nestingLevel++;
    }
    if (CLOSING_BRACKETS.includes(char)) {
      nestingLevel--;
      if (nestingLevel === 0) {
        // 已离开 properties 数组
        return false;
      }
    }
  }
  return nestingLevel === 1;
}

export function registerTemplateSuggestions(
  monacoNs: typeof monaco,
): void {
  const { languages } = monacoNs;
  const snippets = [
    {
      label: 'Property',
      detail: 'property',
      documentation: '模版一个简单属性',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:String}",\n  "binding": {\n    "type": "property",\n    "name": "${3:属性名}"\n  },\n  "value": "${4:默认值}"\n}',
    },
    {
      label: 'Task definition type',
      detail: 'orcheng:taskDefinition:type',
      documentation: '模版任务定义类型',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:Hidden}",\n  "binding": {\n    "type": "orcheng:taskDefinition:type"\n  },\n  "value": "${3:任务定义类型}"\n}',
    },
    {
      label: 'Input',
      detail: 'orcheng:input',
      documentation: '模版一个输入映射',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:String}",\n  "feel": "required",\n  "binding": {\n    "type": "orcheng:input",\n    "name": "${3:变量名}"\n  },\n  "value": "=${4:默认表达式}"\n}',
    },
    {
      label: 'Output',
      detail: 'orcheng:output',
      documentation: '模版一个输出映射',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:String}",\n  "binding": {\n    "type": "orcheng:output",\n    "source": "=${3:输出表达式}"\n  },\n  "value": "${4:默认变量名}"\n}',
    },
    {
      label: 'Orcheng Property',
      detail: 'orcheng:property',
      documentation: '模版一个 orcheng 扩展属性',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:String}",\n  "binding": {\n    "type": "orcheng:property",\n    "name": "${3:属性名}"\n  },\n  "value": "${4:默认值}"\n}',
    },
    {
      label: 'Task Header',
      detail: 'orcheng:taskHeader',
      documentation: '模版一个任务头',
      insertText:
        '{\n  "label": "${1:属性标签}",\n  "type": "${2:String}",\n  "binding": {\n    "type": "orcheng:taskHeader",\n    "key": "${3:任务头名}"\n  },\n  "value": "${4:默认任务头值}"\n}',
    },
  ].map((snippet) => ({
    ...snippet,
    kind: languages.CompletionItemKind.Function,
    insertTextRules: languages.CompletionItemInsertTextRule.InsertAsSnippet,
  }));

  languages.registerCompletionItemProvider('json', {
    provideCompletionItems(model, position) {
      const textUntilPosition = model.getValueInRange({
        startLineNumber: 1,
        startColumn: 1,
        endLineNumber: position.lineNumber,
        endColumn: position.column,
      });
      if (!isInPropertiesRoot(textUntilPosition)) {
        return { suggestions: [] };
      }

      const textAfterPosition = model
        .getValue()
        .substring(model.getOffsetAt(position));
      const isLastProperty = textAfterPosition.trimStart().startsWith(']');

      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      return {
        suggestions: snippets.map((snippet) => ({
          ...snippet,
          insertText: isLastProperty
            ? snippet.insertText
            : `${snippet.insertText},`,
          range,
        })),
      };
    },
  });
}
