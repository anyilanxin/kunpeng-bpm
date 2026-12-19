/*
 * Copyright (c) 2022-present camunda Services GmbH
 * SPDX-License-Identifier: MIT
 */

import ElementTemplateIconRenderer from './ElementTemplateIconRenderer.js';

export { getModelerTemplateIcon } from './util/index.js';

export default {
  __init__: ['elementTemplateIconRenderer'],
  elementTemplateIconRenderer: ['type', ElementTemplateIconRenderer],
};
