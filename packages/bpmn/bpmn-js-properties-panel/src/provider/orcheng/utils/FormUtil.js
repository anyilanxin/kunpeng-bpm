import { isDefined } from 'min-dash';

import {
  getBusinessObject,
  is
} from '@orcheng/bpmn-js';

import { nextId } from '../../../utils/ElementUtil';

import { getExtensionElementsList } from '../../../utils/ExtensionElementsUtil';

const FORM_KEY_PREFIX = 'orcheng-forms:bpmn:',
      USER_TASK_FORM_ID_PREFIX = 'UserTaskForm_';

export const FORM_TYPES = {
  ORCHENG_FORM_EMBEDDED: 'orcheng-form-embedded',
  ORCHENG_FORM_LINKED: 'orcheng-form-linked',
  CUSTOM_FORM: 'custom-form',
  EXTERNAL_REFERENCE: 'external-reference'
};

export const DEFAULT_FORM_TYPE = FORM_TYPES.ORCHENG_FORM_LINKED;

export function getFormDefinition(element) {
  const businessObject = getBusinessObject(element);

  const formDefinitions = getExtensionElementsList(businessObject, 'orcheng:FormDefinition');

  return formDefinitions[ 0 ];
}

export function getUserTaskForm(element, rootElement) {
  rootElement = rootElement || getRootElement(element);

  const formDefinition = getFormDefinition(element);

  if (!formDefinition) {
    return;
  }

  const formKey = formDefinition.get('formKey');

  const userTaskForms = getExtensionElementsList(rootElement, 'orcheng:UserTaskForm');

  return userTaskForms.find(userTaskForm => {
    return userTaskFormIdToFormKey(userTaskForm.get('id')) === formKey;
  });
}

export function userTaskFormIdToFormKey(userTaskFormId) {
  return `${ FORM_KEY_PREFIX }${ userTaskFormId }`;
}

export function formKeyToUserTaskFormId(formKey) {
  return formKey.replace(FORM_KEY_PREFIX, '');
}

export function createUserTaskFormId() {
  return nextId(USER_TASK_FORM_ID_PREFIX);
}

export function getRootElement(element) {
  const businessObject = getBusinessObject(element);

  let parent = businessObject;

  while (parent.$parent && !is(parent, 'bpmn:Process')) {
    parent = parent.$parent;
  }

  return parent;
}

export function getFormType(element) {
  const formDefinition = getFormDefinition(element);

  if (!formDefinition) {
    return;
  }

  const formId = formDefinition.get('formId'),
        formKey = formDefinition.get('formKey'),
        externalReference = formDefinition.get('externalReference');

  if (isDefined(formId)) {
    return FORM_TYPES.ORCHENG_FORM_LINKED;
  }

  if (isDefined(externalReference)) {
    return FORM_TYPES.EXTERNAL_REFERENCE;
  }

  if (isDefined(formKey)) {

    if (getUserTaskForm(element)) {
      return FORM_TYPES.ORCHENG_FORM_EMBEDDED;
    }

    return FORM_TYPES.CUSTOM_FORM;
  }
}

export function isOrchengUserTask(element) {
  // 引擎只有一种用户任务（orcheng:userTask 标记已拔除），用户任务即 orcheng 用户任务
  return is(element, 'bpmn:UserTask');
}
