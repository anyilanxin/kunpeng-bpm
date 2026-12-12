import CommandInterceptor from 'diagram-js/lib/command/CommandInterceptor.js';

import { is } from '@orcheng/bpmn-js';

import {
  getOutputParameters,
  getIoMapping
} from './util/InputOutputUtil.js';

const HIGH_PRIORITY = 5000;

/**
 * Orcheng BPMN behavior for updating <bpmn:CallActivity> elements
 * ensuring that:
 *
 * - `<orcheng:Output>` elements are removed if `orcheng:propagateAllChildVariables` is set to true
 */
export default class CallActivityVariablesPropagationBehavior extends CommandInterceptor {
  constructor(eventBus, modeling) {
    super(eventBus);

    // Remove <orcheng:Output> elements if orcheng:propagateAllChildVariables is set to true.
    this.postExecute('element.updateModdleProperties' , HIGH_PRIORITY, function(context) {
      const {
        element,
        moddleElement,
        properties = {}
      } = context;

      const propagateAllChildVariables =
        properties.propagateAllChildVariables ||
        properties[ 'orcheng:propagateAllChildVariables' ];

      if (
        !is(element, 'bpmn:CallActivity')
        || !is(moddleElement, 'orcheng:CalledElement')
        || !propagateAllChildVariables
      ) {
        return;
      }

      const outputParameters = getOutputParameters(element);

      if (!outputParameters || !outputParameters.length) {
        return;
      }

      const ioMapping = getIoMapping(element);

      modeling.updateModdleProperties(element, ioMapping, {
        'orcheng:outputParameters': []
      });
    }, true);
  }
}

CallActivityVariablesPropagationBehavior.$inject = [
  'eventBus',
  'modeling'
];
