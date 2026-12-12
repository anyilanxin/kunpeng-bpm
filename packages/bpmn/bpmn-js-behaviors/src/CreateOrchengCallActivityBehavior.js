import { has } from 'min-dash';

import { createElement } from './util/ElementUtil.js';

import { getCalledElement } from './util/CalledElementUtil.js';

import {
  getBusinessObject,
  is
} from '@orcheng/bpmn-js';

import CommandInterceptor from 'diagram-js/lib/command/CommandInterceptor.js';

const HIGH_PRIORITY = 5000;


/**
 * Orcheng BPMN specific behavior for creating call activities.
 */
export default class CreateOrchengCallActivityBehavior extends CommandInterceptor {
  constructor(bpmnFactory, eventBus, modeling) {
    super(eventBus);

    /**
     * Add orcheng:CalledElement extension element with orcheng:propagateAllChildVariables attribute = false
     * when creating bpmn:CallActivity.
     */
    this.postExecuted('shape.create', HIGH_PRIORITY, function(context) {
      const { shape } = context;

      if (!is(shape, 'bpmn:CallActivity')) {
        return;
      }

      const businessObject = getBusinessObject(shape);

      let calledElement = getCalledElement(businessObject);

      if (!calledElement) {
        let extensionElements = businessObject.get('extensionElements');

        if (!extensionElements) {
          extensionElements = createElement(
            'bpmn:ExtensionElements',
            {
              values: []
            },
            businessObject,
            bpmnFactory
          );

          modeling.updateProperties(shape, { extensionElements });
        }

        calledElement = createElement(
          'orcheng:CalledElement',
          {
            propagateAllChildVariables: false
          },
          extensionElements,
          bpmnFactory
        );

        modeling.updateModdleProperties(shape, extensionElements, {
          values: [
            ...(extensionElements.values || []),
            calledElement
          ]
        });
      } else if (!has(calledElement, 'propagateAllChildVariables')) {

        // set orcheng:propagateAllChildVariables to false if orcheng:CalledElement exists
        modeling.updateModdleProperties(shape, calledElement, {
          propagateAllChildVariables: false
        });
      }
    }, true);

  }
}

CreateOrchengCallActivityBehavior.$inject = [
  'bpmnFactory',
  'eventBus',
  'modeling'
];
