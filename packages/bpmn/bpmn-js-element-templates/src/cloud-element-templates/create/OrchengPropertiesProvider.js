import {
  createOrchengProperty,
  ensureExtension,
  shouldUpdate
} from '../CreateHelper';
import { getDefaultValue } from '../Helper';


/**
 * A provider that sets up the `orcheng:property` binding
 * on a newly created moddle element.
 */
export default class OrchengPropertiesProvider {
  static create(element, options) {
    const {
      property,
      bpmnFactory
    } = options;

    const {
      binding,
    } = property;

    const value = getDefaultValue(property);

    const orchengProperties = ensureExtension(element, 'orcheng:Properties', bpmnFactory);

    if (!shouldUpdate(value, property)) {
      return;
    }

    const orchengProperty = createOrchengProperty(binding, value, bpmnFactory);
    orchengProperty.$parent = orchengProperties;
    orchengProperties.get('properties').push(orchengProperty);
  }
}
