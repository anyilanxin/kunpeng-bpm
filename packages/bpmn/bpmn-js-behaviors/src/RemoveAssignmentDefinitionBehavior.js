import { is } from '@orcheng/bpmn-js';

import { getBusinessObject } from '@orcheng/bpmn-js';

import CommandInterceptor from 'diagram-js/lib/command/CommandInterceptor.js';

import { isUndefined } from 'min-dash';

import { removeExtensionElements } from './util/ExtensionElementsUtil.js';

const HIGH_PRIORITY = 5000;


/**
 * Orcheng BPMN behavior removing orcheng:AssignmentDefinition elements without
 * orcheng:assignee, orcheng:candidateGroups or orcheng:candidateUsers.
 */
export default class RemoveAssignmentDefinitionBehavior extends CommandInterceptor {
  constructor(commandStack, eventBus) {
    super(eventBus);

    this.postExecuted('element.updateModdleProperties' , HIGH_PRIORITY, function(context) {
      const {
        element,
        moddleElement
      } = context;

      if (!is(moddleElement, 'orcheng:AssignmentDefinition')) {
        return;
      }

      const assignmentDefinition = moddleElement;

      if (
        is(element, 'bpmn:UserTask')
          && isUndefined(assignmentDefinition.get('orcheng:assignee'))
          && isUndefined(assignmentDefinition.get('orcheng:candidateGroups'))
          && isUndefined(assignmentDefinition.get('orcheng:candidateUsers'))
      ) {
        const businessObject = getBusinessObject(element);

        removeExtensionElements(element, businessObject, assignmentDefinition, commandStack);
      }
    }, true);

  }
}

RemoveAssignmentDefinitionBehavior.$inject = [
  'commandStack',
  'eventBus'
];
