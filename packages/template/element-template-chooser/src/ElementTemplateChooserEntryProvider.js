import {
  getBusinessObject
} from '@orcheng/bpmn-js';

/**
 * 事件定义类型 → @orcheng/bpmn-js 新内核 eventSymbol 映射
 * （与 anyi 侧 BpmnReplaceCompatModule 同一契约）。
 */
const EVENT_DEFINITION_TO_SYMBOL = {
  'bpmn:MessageEventDefinition': 'message',
  'bpmn:TimerEventDefinition': 'timer',
  'bpmn:ErrorEventDefinition': 'error',
  'bpmn:EscalationEventDefinition': 'escalation',
  'bpmn:SignalEventDefinition': 'signal',
  'bpmn:ConditionalEventDefinition': 'conditional',
  'bpmn:TerminateEventDefinition': 'terminate',
  'bpmn:LinkEventDefinition': 'link',
  'bpmn:CancelEventDefinition': 'cancel',
  'bpmn:CompensateEventDefinition': 'compensation'
};

/** 不可作为「追加」目标的元素类型（开始事件无入边、边界事件须吸附宿主） */
const NON_APPENDABLE_TYPES = [
  'bpmn:StartEvent',
  'bpmn:BoundaryEvent',
  'bpmn:Participant',
  'bpmn:Lane',
  'bpmn:DataObjectReference',
  'bpmn:DataStoreReference',
  'bpmn:TextAnnotation'
];

/** 不可作为「创建」目标的元素类型（边界事件须吸附宿主、池/泳道不可嵌套） */
const NON_CREATABLE_TYPES = [
  'bpmn:BoundaryEvent',
  'bpmn:Participant',
  'bpmn:Lane'
];

/** 事件子流程标记（规范 §13.5.4：不可有入边，不作追加源） */
function isEventSubProcess(element) {
  return !!(element?.businessObject?.triggeredByEvent);
}

/**
 * A entry provider for the <element-template-chooser> popup menu,
 * and template group contributor for orcheng's 'bpmn-replace' /
 * 'bpmn-append' / 'bpmn-create' popup menus.
 *
 * 本地适配（@orcheng/bpmn-js）：
 * - getBusinessObject 改自内核导出；
 * - 已应用模版标识读取 orcheng:modelerTemplate（原上游为 modelerTemplate）；
 * - 同时注册到 orcheng 的「更改元素 / 追加元素 / 创建元素」三张弹框，
 *   以独立分组（模版 category，未指定时归入「Templates」）展示可用模版。
 */
export default function ElementTemplateChooserEntryProvider(
    popupMenu,
    eventBus,
    translate,
    elementTemplates,
    modeling,
    autoPlace,
    elementRegistry,
    canvas,
    selection) {

  this._popupMenu = popupMenu;
  this._eventBus = eventBus;
  this._translate = translate;
  this._elementTemplates = elementTemplates;
  this._modeling = modeling;
  this._autoPlace = autoPlace;
  this._elementRegistry = elementRegistry;
  this._canvas = canvas;
  this._selection = selection;
  this._activeMenuId = null;

  // PopupMenu.open 在构建条目前同步触发 popupMenu.open.allowed，
  // 借此识别当前正在构建的是哪一张菜单（getPopupMenuEntries 本身只收 target）。
  this._eventBus.on('popupMenu.open.allowed', (event) => {
    this._activeMenuId = event.providerId;
  });

  this.register();
}

ElementTemplateChooserEntryProvider.$inject = [
  'popupMenu',
  'eventBus',
  'translate',
  'elementTemplates',
  'modeling',
  'autoPlace',
  'elementRegistry',
  'canvas',
  'selection'
];

/**
 * Register replace menu provider in the popup menu
 */
ElementTemplateChooserEntryProvider.prototype.register = function() {
  this._popupMenu.registerProvider('element-template-chooser', this);
  this._popupMenu.registerProvider('bpmn-replace', this);
  this._popupMenu.registerProvider('bpmn-append', this);
  this._popupMenu.registerProvider('bpmn-create', this);
};

/**
 * Adds the element templates to the popup menu.
 * @param {djs.model.Base} element
 *
 * @returns {Object}
 */
ElementTemplateChooserEntryProvider.prototype.getPopupMenuEntries = function(element) {

  const menuId = this._activeMenuId;

  if (menuId === 'bpmn-replace') {
    return this._getReplaceEntries(element);
  }

  if (menuId === 'bpmn-append') {
    return this._getAppendEntries(element);
  }

  if (menuId === 'bpmn-create') {
    return this._getCreateEntries(element);
  }

  // convert to object
  return this.getTemplateEntries(element).reduce((entries, [ key, value ]) => {
    entries[key] = value;

    return entries;
  }, {});

};

/**
 * 模版图标（仅在配置了 icon.contents 时下发 imageUrl）
 *
 * @param {Object} template
 * @returns {{ imageUrl?: string }}
 */
ElementTemplateChooserEntryProvider.prototype._iconOf = function(template) {
  return template.icon?.contents ? { imageUrl: template.icon.contents } : {};
};

/**
 * 分组：优先取模版 category，未配置时统一归入「Templates」组。
 *
 * @param {Object} template
 * @returns {{ id: string, name: string }}
 */
ElementTemplateChooserEntryProvider.prototype._groupOf = function(template) {
  const translate = this._translate;
  const { category } = template;

  return category
    ? { id: category.id, name: translate(category.name) }
    : { id: 'templates', name: translate('Templates') };
};

/**
 * 构建带 steps 子菜单的条目（steps 逐层展开，叶子触发 onPick(presetId)）。
 *
 * @param {Object} template
 * @param {string} keyPrefix
 * @param {(presetId?: string) => void} onPick
 */
ElementTemplateChooserEntryProvider.prototype._buildMenuEntries = function(template, keyPrefix, onPick) {

  const translate = this._translate;

  function getEntryAction(node) {
    if (!node.steps?.length) {
      return {
        action: () => onPick(node.presetId)
      };
    }

    return {
      entries: node.steps.reduce((entries, step, index) => {
        entries[`step-${ index }`] = {
          label: translate(step.name),
          description: step.description && translate(step.description),
          search: step.keywords,
          ...getEntryAction(step)
        };

        return entries;
      }, {})
    };
  }

  return {
    [`${ keyPrefix }-${ template.id }`]: {
      label: template.name && translate(template.name),
      description: template.description && translate(template.description),
      documentationRef: template.documentationRef,
      group: this._groupOf(template),
      search: template.keywords,
      ...this._iconOf(template),
      ...getEntryAction(template)
    }
  };
};

/**
 * 「更改元素」（bpmn-replace）：列出与当前元素可替换类型兼容的模版，
 * 选中后先切换至模版目标类型（若不同），再应用模版。
 *
 * @param {djs.model.Base} element
 */
ElementTemplateChooserEntryProvider.prototype._getReplaceEntries = function(element) {

  const popupMenu = this._popupMenu;
  const modeling = this._modeling;
  const elementRegistry = this._elementRegistry;
  const elementTemplates = this._elementTemplates;

  if (!element?.businessObject || element.waypoints) {
    return {};
  }

  return elementTemplates.getLatest(element)
    .filter(template => !isTemplateApplied(element, template))
    .reduce((entries, template) => {
      const built = this._buildMenuEntries(template, 'replace-template', (presetId) => {
        const targetType = template.elementType?.value || element.type;
        let targetElement = element;

        if (targetType !== element.type) {
          const eventDefinitionType = template.elementType?.eventDefinition;
          modeling.replaceElement(element, {
            type: targetType,
            ...(eventDefinitionType
              ? { eventSymbol: EVENT_DEFINITION_TO_SYMBOL[eventDefinitionType] || eventDefinitionType }
              : {})
          });
          targetElement = elementRegistry.get(element.id);
        }

        elementTemplates.applyTemplate(targetElement, template, { presetId });
        popupMenu.close();
      });

      return Object.assign(entries, built);
    }, {});
};

/**
 * 「追加元素」（bpmn-append）：通过 elementTemplates.createElement 创建带模版
 * 默认值与扩展属性的形状，再经 autoPlace.append 追加到当前节点之后。
 *
 * @param {djs.model.Base} element
 */
ElementTemplateChooserEntryProvider.prototype._getAppendEntries = function(element) {

  const popupMenu = this._popupMenu;
  const autoPlace = this._autoPlace;
  const elementTemplates = this._elementTemplates;

  if (!element?.businessObject || element.waypoints || isEventSubProcess(element)) {
    return {};
  }

  return elementTemplates.getLatest()
    .filter(template => {
      const targetType = template.elementType?.value || template.appliesTo?.[0];
      return targetType && !NON_APPENDABLE_TYPES.includes(targetType) && template.appliesTo?.some(t => !NON_APPENDABLE_TYPES.includes(t));
    })
    .reduce((entries, template) => {
      const built = this._buildMenuEntries(template, 'append-template', () => {
        const shape = elementTemplates.createElement(template);
        autoPlace.append(element, shape, {
          connection: { type: 'bpmn:SequenceFlow' }
        });
        popupMenu.close();
      });

      return Object.assign(entries, built);
    }, {});
};

/**
 * 「创建元素」（bpmn-create）：创建带模版默认值的形状并落到目标容器
 * （或画布根平面）的可视区中心。
 *
 * @param {djs.model.Base} element
 */
ElementTemplateChooserEntryProvider.prototype._getCreateEntries = function(element) {

  const popupMenu = this._popupMenu;
  const modeling = this._modeling;
  const canvas = this._canvas;
  const selection = this._selection;
  const elementTemplates = this._elementTemplates;

  const isRoot = element === canvas.getRootElement();
  const isExpandedContainer = !!element?.isExpanded;

  if (!isRoot && !isExpandedContainer) {
    return {};
  }

  return elementTemplates.getLatest()
    .filter(template => {
      const targetType = template.elementType?.value || template.appliesTo?.[0];
      return targetType && !NON_CREATABLE_TYPES.includes(targetType);
    })
    .reduce((entries, template) => {
      const built = this._buildMenuEntries(template, 'create-template', () => {
        const shape = elementTemplates.createElement(template);
        const viewbox = canvas.viewbox();
        const position = {
          x: viewbox.x + viewbox.width / 2,
          y: viewbox.y + viewbox.height / 2
        };
        const created = modeling.createShape(shape, position, element);
        selection.select(created);
        popupMenu.close();
      });

      return Object.assign(entries, built);
    }, {});
};

/**
 * Get all element templates that can be used to replace the given element.
 *
 * @param {djs.model.Base} element
 *
 * @return {Array<Object>} a list of element templates as menu entries
 */
ElementTemplateChooserEntryProvider.prototype.getTemplateEntries = function(element) {

  const eventBus = this._eventBus;
  const translate = this._translate;

  return this._getMatchingTemplates(element).map(template => {

    const {
      icon = {},
      category,
      keywords = []
    } = template;

    const entryId = `apply-template-${ template.id }`;

    /**
     * Build the navigation action for a node (the template or one of its steps).
     *
     * A node with steps becomes a navigable category (via nested `entries`); a
     * leaf applies the template (via `action`), optionally with a step's `presetId`.
     *
     * @param {Object} node template or step carrying `steps` and/or `presetId`
     * @param {string} idPrefix
     *
     * @return {Object} `{ entries }` for a category or `{ action }` for a leaf
     */
    function getEntryAction(node, idPrefix) {
      if (!node.steps?.length) {
        return {
          action: () => {
            eventBus.fire('elementTemplateChooser.chosen', { element, template, presetId: node.presetId });
          }
        };
      }

      const entries = node.steps.reduce((entries, step, index) => {
        const id = `step-${ index }`;

        entries[id] = {
          label: translate(step.name),
          description: step.description && translate(step.description),
          imageUrl: icon.contents,
          search: step.keywords,
          ...getEntryAction(step, id)
        };

        return entries;
      }, {});

      return { entries };
    }

    return [ entryId, {
      label: template.name && translate(template.name),
      description: template.description && translate(template.description),
      documentationRef: template.documentationRef,
      imageUrl: icon.contents,
      search: keywords,
      group: category && { ...category, name: translate(category.name) },
      ...getEntryAction(template, entryId)
    } ];
  });
};

/**
 * Returns the templates that can the element can be replaced with.
 *
 * @param  {djs.model.Base} element
 *
 * @return {Array<ElementTemplate>}
 */
ElementTemplateChooserEntryProvider.prototype._getMatchingTemplates = function(element) {
  return this._elementTemplates.getLatest(element).filter(template => {
    return !isTemplateApplied(element, template);
  });
};


// helpers ////////////

export function isTemplateApplied(element, template) {
  const businessObject = getBusinessObject(element);

  if (businessObject) {
    return businessObject.get('orcheng:modelerTemplate') === template.id;
  }

  return false;
}
