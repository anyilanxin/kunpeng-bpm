import {
  ensureExtension
} from '../CreateHelper';
import { getDefaultValue } from '../Helper';

import {
  getTaskDefinitionPropertyName
} from '../util/taskDefinition';


export default class TaskDefinitionTypeBindingProvider {
  static create(element, options) {
    const {
      property,
      bpmnFactory
    } = options;

    const value = getDefaultValue(property);
    const propertyName = getTaskDefinitionPropertyName(property.binding);

    const taskDefinition = ensureExtension(element, 'orcheng:TaskDefinition', bpmnFactory);
    taskDefinition.set(propertyName, value);
  }
}
