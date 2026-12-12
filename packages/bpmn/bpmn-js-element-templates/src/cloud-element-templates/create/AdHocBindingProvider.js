import { ensureExtension } from '../CreateHelper';
import { getDefaultValue } from '../Helper';

/**
 * Provider for the `orcheng:adHoc` binding. Ensures a single orcheng:AdHoc extension
 * element exists and sets the configured property on it.
 */
export default class AdHocBindingProvider {
  static create(element, options) {
    const { property, bpmnFactory } = options;

    const { binding } = property;
    const { property: propertyName } = binding;

    const value = getDefaultValue(property);

    const adHoc = ensureExtension(element, 'orcheng:AdHoc', bpmnFactory);

    adHoc.set(propertyName, value);
  }
}

