import {
  getBusinessObject,
  isAny,
  is
} from '@orcheng/bpmn-js';

import {
  getExtensionElementsList
} from '../../../utils/ExtensionElementsUtil';

// import { isOrchengServiceTask } from './OrchengServiceTaskUtil';

export function areAdditionsSupported(businessObject, moddle) {
  const dynamicAdditionsDescriptor = moddle.getTypeDescriptor('orcheng:DynamicAdditions');

  return isAny(businessObject, dynamicAdditionsDescriptor.meta.allowedIn);
}


/**
 * Get first orcheng:additionDynamics element for a specific element.
 *
 * @param  {ModdleElement} element
 *
 * @return {ModdleElement} a orcheng:dynamicAdditions element
 */
export function getDynamicAdditions(element) {
  const businessObject = getBusinessObject(element);

  return getExtensionElementsList(businessObject, 'orcheng:DynamicAdditions')[0];
}

/**
 * Retrieve all orcheng:Header elements for a specific element.
 *
 * @param  {ModdleElement} element
 *
 * @return {Array<ModdleElement>} a list of orcheng:Header elements
 */
export function getAdditions(element) {
  const dynamics = getDynamicAdditions(element);

  return dynamics ? dynamics.get('values') : [];
}


export function getRelevantBusinessObject(element) {
  let businessObject = getBusinessObject(element);

  if (is(element, 'bpmn:Participant')) {
    return businessObject.get('processRef');
  }

  return businessObject;
}