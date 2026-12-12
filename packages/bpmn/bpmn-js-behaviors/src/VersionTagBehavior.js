import { isDefined } from 'min-dash';

import CommandInterceptor from 'diagram-js/lib/command/CommandInterceptor.js';

import {
  getBusinessObject,
  is,
  isAny
} from '@orcheng/bpmn-js';
import { removeExtensionElements } from './util/ExtensionElementsUtil.js';

/**
 * Orcheng BPMN specific version tag behavior.
 */
export default class VersionTagBehavior extends CommandInterceptor {
  constructor(eventBus, commandStack) {
    super(eventBus);

    /**
     * Ensure that `orcheng:BindingTypeSupported` (`orcheng:CalledDecision`,
     * `orcheng:CalledElement` and `orcheng:FormDefinition`) only has
     * `orcheng:versionTag` if `orcheng:bindingType` is `versionTag`.
     */
    this.preExecute('element.updateModdleProperties', function(context) {
      const {
        moddleElement,
        properties
      } = context;

      if (!isAny(moddleElement, [
        'orcheng:CalledDecision',
        'orcheng:CalledElement',
        'orcheng:FormDefinition'
      ])) {
        return;
      }

      // unset `orcheng:versionTag` if `orcheng:bindingType` is not set to `versionTag`
      if ('bindingType' in properties
        && properties.bindingType !== 'versionTag'
        && isDefined(moddleElement.get('versionTag'))) {
        properties.versionTag = undefined;
      }

      // set `orcheng:bindingType` to `versionTag` if `orcheng:versionTag` is set
      if (isDefined(properties.versionTag) && moddleElement.get('bindingType') !== 'versionTag') {
        properties.bindingType = 'versionTag';
      }
    }, true);

    /**
     * Remove `orcheng:VersionTag` if its value is empty.
     */
    this.postExecuted('element.updateModdleProperties', function(context) {
      const {
        element,
        moddleElement
      } = context;

      if (!is(moddleElement, 'orcheng:VersionTag')) {
        return;
      }

      let businessObject = getBusinessObject(element);

      if (is(element, 'bpmn:Participant')) {
        businessObject = businessObject.get('processRef');
      }

      if (isEmpty(moddleElement.get('value'))) {
        removeExtensionElements(element, businessObject, moddleElement, commandStack);
      }
    }, true);
  }
}

VersionTagBehavior.$inject = [
  'eventBus',
  'commandStack'
];

// helpers //////////

function isEmpty(value) {
  return value == undefined || value === '';
}
