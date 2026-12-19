/*
 * Copyright (c) 2022-present camunda Services GmbH
 * SPDX-License-Identifier: MIT
 */

import { getBusinessObject, is } from '@orcheng/bpmn-js';

/**
 * Get icon defined on a moddle element.
 *
 * @param {ModdleElement} element
 * @param {string} iconProperty
 * @return {string}
 */
export function getModelerTemplateIcon(element, iconProperty) {
  iconProperty = iconProperty || 'orcheng:modelerTemplateIcon';

  const businessObject = getBusinessObject(element);

  return (
    businessObject.get(iconProperty) ||
    (is(element, 'bpmn:Participant') &&
      businessObject.get('processRef')?.get(iconProperty)) ||
    undefined
  );
}
