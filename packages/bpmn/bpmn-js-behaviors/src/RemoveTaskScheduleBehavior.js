import { is } from '@orcheng/bpmn-js';

import { getBusinessObject } from '@orcheng/bpmn-js';

import CommandInterceptor from 'diagram-js/lib/command/CommandInterceptor.js';

import { isUndefined } from 'min-dash';

import { removeExtensionElements } from './util/ExtensionElementsUtil.js';

const HIGH_PRIORITY = 5000;


/**
 * Orcheng BPMN behavior removing orcheng:TaskSchedule elements without
 * orcheng:dueDate and orcheng:followUpDate.
 */
export default class RemoveTaskScheduleBehavior extends CommandInterceptor {
  constructor(commandStack, eventBus) {
    super(eventBus);

    this.postExecuted('element.updateModdleProperties' , HIGH_PRIORITY, function(context) {
      const {
        element,
        moddleElement
      } = context;

      if (!is(moddleElement, 'orcheng:TaskSchedule')) {
        return;
      }

      const taskSchedule = moddleElement;

      if (
        is(element, 'bpmn:UserTask')
          && isUndefined(taskSchedule.get('orcheng:dueDate'))
          && isUndefined(taskSchedule.get('orcheng:followUpDate'))
      ) {
        const businessObject = getBusinessObject(element);

        removeExtensionElements(element, businessObject, taskSchedule, commandStack);
      }
    }, true);

  }
}

RemoveTaskScheduleBehavior.$inject = [
  'commandStack',
  'eventBus'
];
