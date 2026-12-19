/*
 * Copyright (c) 2022-present camunda Services GmbH
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * 上游：@bpmn-io/element-template-icon-renderer@1.0.1 (MIT)
 * 本地适配（@orcheng/bpmn-js）：
 * 1. orcheng 内核 BpmnRenderer 已无 handlers / renderIcon 开关，且默认任务字形恒绘制在左上角；
 *    这里对任务族（Task 非子流程/调用活动）复用 drawRoundedBox + paintActivityMarkers +
 *    drawInternalLabel 跳过默认类型字形，对事件族绘制标准圆环（跳过默认事件符号），避免与模版图标重叠。
 * 2. 预览/幽灵形状（appendPreview / createPreview）与正式元素走同一 drawShape 入口：
 *    只要幽灵 bo 带上了 iconProperty（经 elementTemplates.createElement 或 applyTemplate），
 *    预览即渲染模版自定义图标而非 ServiceTask 原始图标。
 */

import { getBusinessObject, is, isAny } from '@orcheng/bpmn-js';

import BaseRenderer from 'diagram-js/lib/draw/BaseRenderer';
import inherits from 'inherits-browser';

import {
  append as svgAppend,
  attr as svgAttr,
  create as svgCreate,
} from 'tiny-svg';

import { getModelerTemplateIcon } from './util/index.js';

var HIGH_PRIORITY = 1250;

var LEGACY_HANDLER_TYPES = [
  'bpmn:BoundaryEvent',
  'bpmn:CallActivity',
  'bpmn:EndEvent',
  'bpmn:IntermediateCatchEvent',
  'bpmn:IntermediateThrowEvent',
  'bpmn:Participant',
  'bpmn:StartEvent',
  'bpmn:Task',
  'bpmn:AdHocSubProcess',
  'bpmn:Transaction',
  'bpmn:SubProcess',
];

export default function ElementTemplateIconRenderer(
  config,
  bpmnRenderer,
  eventBus,
) {
  this._bpmnRenderer = bpmnRenderer;

  this._iconProperty = config?.iconProperty;

  BaseRenderer.call(this, eventBus, HIGH_PRIORITY);
}

inherits(ElementTemplateIconRenderer, BaseRenderer);

ElementTemplateIconRenderer.prototype.canRender = function (element) {
  if (element.labelTarget) {
    return false;
  }

  return !!(
    isAny(element, ['bpmn:Activity', 'bpmn:Event', 'bpmn:Participant']) &&
    this._getIcon(element)
  );
};

ElementTemplateIconRenderer.prototype._getIcon = function (element) {
  return getModelerTemplateIcon(element, this._iconProperty);
};

/**
 * 绘制不含默认类型图标的 orcheng 任务/事件底形。
 *
 * @param {SVGElement} parentGfx
 * @param {djs.model.Base} element
 * @return {boolean} 是否已由 orcheng 适配分支完成底形绘制
 */
ElementTemplateIconRenderer.prototype._drawBaseWithoutDefaultIcon = function (
  parentGfx,
  element,
) {
  const renderer = this._bpmnRenderer;

  if (typeof renderer.painterFor !== 'function') {
    return false;
  }

  const theme = renderer.themeFor(element);

  // 任务族：跳过 paintTask 内的 drawTaskMarker，保留圆角盒、底部标记行与形内标签
  if (
    is(element, 'bpmn:Task') &&
    !isAny(element, ['bpmn:SubProcess', 'bpmn:CallActivity'])
  ) {
    renderer.drawRoundedBox(parentGfx, element, theme, 2);
    renderer.paintActivityMarkers(parentGfx, element, theme);
    renderer.drawInternalLabel(parentGfx, element);
    return true;
  }

  // 事件族：绘制标准事件圆环（与 BpmnRenderer.drawEvent 线宽/双环/非中断虚线一致），跳过默认事件符号
  if (is(element, 'bpmn:Event')) {
    const bo = getBusinessObject(element);
    const type = bo.$type;
    const cx = element.width / 2;
    const cy = element.height / 2;
    const r = element.width / 2;
    const nonInterrupting =
      (type === 'bpmn:BoundaryEvent' && bo.cancelActivity === false) ||
      (type === 'bpmn:StartEvent' && bo.isInterrupting === false);
    const doubleRing = isAny(element, [
      'bpmn:IntermediateCatchEvent',
      'bpmn:IntermediateThrowEvent',
      'bpmn:BoundaryEvent',
    ]);

    const circle = svgCreate('circle');
    svgAttr(circle, {
      cx: cx,
      cy: cy,
      r: r,
      fill: theme.fill,
      stroke: theme.stroke,
      'stroke-width': type === 'bpmn:EndEvent' ? 4 : 2,
      ...(nonInterrupting ? { 'stroke-dasharray': '6 4' } : {}),
    });
    svgAppend(parentGfx, circle);

    if (doubleRing) {
      const inner = svgCreate('circle');
      svgAttr(inner, {
        cx: cx,
        cy: cy,
        r: r - 4,
        fill: 'none',
        stroke: theme.stroke,
        'stroke-width': 2,
        ...(nonInterrupting ? { 'stroke-dasharray': '6 4' } : {}),
      });
      svgAppend(parentGfx, inner);
    }
    return true;
  }

  return false;
};

ElementTemplateIconRenderer.prototype.drawShape = function (
  parentGfx,
  element,
  attrs = {},
) {
  const renderer = this._bpmnRenderer;
  let gfx;

  if (!this._drawBaseWithoutDefaultIcon(parentGfx, element)) {
    if (renderer.handlers) {
      // 兼容旧版 bpmn-js 渲染器
      const handler =
        renderer.handlers[LEGACY_HANDLER_TYPES.find((t) => is(element, t))];
      gfx = handler(parentGfx, element, { ...attrs, renderIcon: false });
    } else {
      gfx = renderer.drawShape(parentGfx, element, attrs);
    }
  }

  const icon = this._getIcon(element);
  const size = 18;

  const padding = isAny(element, ['bpmn:Activity', 'bpmn:Participant'])
    ? { x: 5, y: 5 }
    : {
        x: (element.width - size) / 2,
        y: (element.height - size) / 2,
      };

  const img = svgCreate('image');
  svgAttr(img, {
    href: icon,
    width: size,
    height: size,
    ...padding,
  });

  svgAppend(parentGfx, img);

  return gfx || parentGfx;
};

ElementTemplateIconRenderer.$inject = [
  'config.elementTemplateIconRenderer',
  'bpmnRenderer',
  'eventBus',
];

export function hasEventDefinition(element) {
  const businessObject = getBusinessObject(element);

  return (businessObject.eventDefinitions || []).length;
}
