
const cache = {};

/**
 * A resolver that caches rules and configuration as part of the bundle,
 * making them accessible in the browser.
 *
 * @param {Object} cache
 */
function Resolver() {}

Resolver.prototype.resolveRule = function(pkg, ruleName) {

  const rule = cache[pkg + '/' + ruleName];

  if (!rule) {
    throw new Error('cannot resolve rule <' + pkg + '/' + ruleName + '>: not bundled');
  }

  if (!rule) {
    throw new Error('cannot resolve rule <' + pkg + '/' + ruleName + '>: not bundled');
  }

  return rule;
};

Resolver.prototype.resolveConfig = function(pkg, configName) {
  throw new Error(
    'cannot resolve config <' + configName + '> in <' + pkg +'>: not bundled'
  );
};

const resolver = new Resolver();

const rules = {
  "@orcheng/orcheng-compat/ad-hoc-sub-process": "error",
  "@orcheng/orcheng-compat/agent-fromai-contract": "error",
  "@orcheng/orcheng-compat/agent-tool-documentation": "warn",
  "@orcheng/orcheng-compat/agent-tool-output-key": "warn",
  "@orcheng/orcheng-compat/before-all-execution-listener": "error",
  "@orcheng/orcheng-compat/element-type": "error",
  "@orcheng/orcheng-compat/cancel-execution-listener": "error",
  "@orcheng/orcheng-compat/called-element": "error",
  "@orcheng/orcheng-compat/collapsed-subprocess": "error",
  "@orcheng/orcheng-compat/connector-properties": "warn",
  "@orcheng/orcheng-compat/duplicate-execution-listener-headers": "error",
  "@orcheng/orcheng-compat/duplicate-execution-listeners": "error",
  "@orcheng/orcheng-compat/duplicate-task-headers": "error",
  "@orcheng/orcheng-compat/error-reference": "error",
  "@orcheng/orcheng-compat/escalation-boundary-event-attached-to-ref": "error",
  "@orcheng/orcheng-compat/escalation-reference": "error",
  "@orcheng/orcheng-compat/event-based-gateway-target": "error",
  "@orcheng/orcheng-compat/executable-process": "error",
  "@orcheng/orcheng-compat/execution-listener": "error",
  "@orcheng/orcheng-compat/feel": "error",
  "@orcheng/orcheng-compat/feel-compatibility": "error",
  "@orcheng/orcheng-compat/implementation": "error",
  "@orcheng/orcheng-compat/inclusive-gateway": "error",
  "@orcheng/orcheng-compat/link-event": "error",
  "@orcheng/orcheng-compat/loop-characteristics": "error",
  "@orcheng/orcheng-compat/io-mapping": "error",
  "@orcheng/orcheng-compat/message-reference": "error",
  "@orcheng/orcheng-compat/no-binding-type": "error",
  "@orcheng/orcheng-compat/no-business-id": "error",
  "@orcheng/orcheng-compat/no-before-all-execution-listener": "error",
  "@orcheng/orcheng-compat/no-candidate-users": "error",
  "@orcheng/orcheng-compat/no-cancel-execution-listener": "error",
  "@orcheng/orcheng-compat/no-execution-listener-headers": "error",
  "@orcheng/orcheng-compat/no-execution-listeners": "error",
  "@orcheng/orcheng-compat/no-expression": "error",
  "@orcheng/orcheng-compat/no-interrupting-event-subprocess": "error",
  "@orcheng/orcheng-compat/no-job-priority-definition": "error",
  "@orcheng/orcheng-compat/no-loop": "error",
  "@orcheng/orcheng-compat/no-multiple-none-start-events": "error",
  "@orcheng/orcheng-compat/no-priority-definition": "error",
  "@orcheng/orcheng-compat/no-propagate-all-parent-variables": "error",
  "@orcheng/orcheng-compat/no-signal-event-sub-process": "error",
  "@orcheng/orcheng-compat/no-task-schedule": "error",
  "@orcheng/orcheng-compat/no-task-listeners": "error",
  "@orcheng/orcheng-compat/no-template": "error",
  "@orcheng/orcheng-compat/no-version-tag": "error",
  "@orcheng/orcheng-compat/no-zeebe-properties": "error",
  "@orcheng/orcheng-compat/priority-definition": "error",
  "@orcheng/orcheng-compat/secrets": "warn",
  "@orcheng/orcheng-compat/sequence-flow-condition": "error",
  "@orcheng/orcheng-compat/signal-reference": "error",
  "@orcheng/orcheng-compat/start-event-form": "error",
  "@orcheng/orcheng-compat/start-event-form-embedded": "warn",
  "@orcheng/orcheng-compat/subscription": "error",
  "@orcheng/orcheng-compat/task-listener": "error",
  "@orcheng/orcheng-compat/task-schedule": "error",
  "@orcheng/orcheng-compat/timer": "error",
  "@orcheng/orcheng-compat/user-task-definition": "warn",
  "@orcheng/orcheng-compat/user-task-form": "error",
  "@orcheng/orcheng-compat/variable-name": "error",
  "@orcheng/orcheng-compat/version-tag": "error",
  "@orcheng/orcheng-compat/wait-for-completion": "error",
  "start-event-required": "error",
  "ad-hoc-sub-process": "error",
  "conditional-event": "error",
  "event-based-gateway": "error",
  "event-sub-process-typed-start-event": "error",
  "link-event": "error",
  "no-duplicate-sequence-flows": "warn",
  "sub-process-blank-start-event": "error",
  "single-blank-start-event": "error"
};

const config = {
  rules: rules
};

const moddleExtensions = {};

const bundle = {
  resolver: resolver,
  config: config,
  moddleExtensions: moddleExtensions
};

export { resolver, config, moddleExtensions };

export default bundle;

import rule_0 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/ad-hoc-sub-process';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/ad-hoc-sub-process'] = rule_0;

import rule_1 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/agent-fromai-contract';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/agent-fromai-contract'] = rule_1;

import rule_2 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/agent-tool-documentation';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/agent-tool-documentation'] = rule_2;

import rule_3 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/agent-tool-output-key';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/agent-tool-output-key'] = rule_3;

import rule_4 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/before-all-execution-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/before-all-execution-listener'] = rule_4;

import rule_5 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/element-type';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/element-type'] = rule_5;

import rule_6 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/cancel-execution-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/cancel-execution-listener'] = rule_6;

import rule_7 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/called-element';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/called-element'] = rule_7;

import rule_8 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/collapsed-subprocess';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/collapsed-subprocess'] = rule_8;

import rule_9 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/connector-properties';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/connector-properties'] = rule_9;

import rule_10 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/duplicate-execution-listener-headers';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/duplicate-execution-listener-headers'] = rule_10;

import rule_11 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/duplicate-execution-listeners';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/duplicate-execution-listeners'] = rule_11;

import rule_12 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/duplicate-task-headers';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/duplicate-task-headers'] = rule_12;

import rule_13 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/error-reference';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/error-reference'] = rule_13;

import rule_14 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/escalation-boundary-event-attached-to-ref';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/escalation-boundary-event-attached-to-ref'] = rule_14;

import rule_15 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/escalation-reference';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/escalation-reference'] = rule_15;

import rule_16 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/event-based-gateway-target';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/event-based-gateway-target'] = rule_16;

import rule_17 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/executable-process';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/executable-process'] = rule_17;

import rule_18 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/execution-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/execution-listener'] = rule_18;

import rule_19 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/feel';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/feel'] = rule_19;

import rule_20 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/feel-compatibility';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/feel-compatibility'] = rule_20;

import rule_21 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/implementation';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/implementation'] = rule_21;

import rule_22 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/inclusive-gateway';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/inclusive-gateway'] = rule_22;

import rule_23 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/link-event';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/link-event'] = rule_23;

import rule_24 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/loop-characteristics';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/loop-characteristics'] = rule_24;

import rule_25 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/io-mapping';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/io-mapping'] = rule_25;

import rule_26 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/message-reference';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/message-reference'] = rule_26;

import rule_27 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-binding-type';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-binding-type'] = rule_27;

import rule_28 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-business-id';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-business-id'] = rule_28;

import rule_29 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-before-all-execution-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-before-all-execution-listener'] = rule_29;

import rule_30 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-candidate-users';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-candidate-users'] = rule_30;

import rule_31 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-cancel-execution-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-cancel-execution-listener'] = rule_31;

import rule_32 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-execution-listener-headers';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-execution-listener-headers'] = rule_32;

import rule_33 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-execution-listeners';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-execution-listeners'] = rule_33;

import rule_34 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-expression';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-expression'] = rule_34;

import rule_35 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-interrupting-event-subprocess';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-interrupting-event-subprocess'] = rule_35;

import rule_36 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-job-priority-definition';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-job-priority-definition'] = rule_36;

import rule_37 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-loop';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-loop'] = rule_37;

import rule_38 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-multiple-none-start-events';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-multiple-none-start-events'] = rule_38;

import rule_39 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-priority-definition';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-priority-definition'] = rule_39;

import rule_40 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-propagate-all-parent-variables';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-propagate-all-parent-variables'] = rule_40;

import rule_41 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-signal-event-sub-process';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-signal-event-sub-process'] = rule_41;

import rule_42 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-task-schedule';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-task-schedule'] = rule_42;

import rule_43 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-task-listeners';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-task-listeners'] = rule_43;

import rule_44 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-template';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-template'] = rule_44;

import rule_45 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-version-tag';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-version-tag'] = rule_45;

import rule_46 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/no-zeebe-properties';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/no-zeebe-properties'] = rule_46;

import rule_48 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/priority-definition';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/priority-definition'] = rule_48;

import rule_50 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/secrets';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/secrets'] = rule_50;

import rule_51 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/sequence-flow-condition';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/sequence-flow-condition'] = rule_51;

import rule_52 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/signal-reference';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/signal-reference'] = rule_52;

import rule_53 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/start-event-form';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/start-event-form'] = rule_53;

import rule_54 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/start-event-form-embedded';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/start-event-form-embedded'] = rule_54;

import rule_55 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/subscription';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/subscription'] = rule_55;

import rule_56 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/task-listener';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/task-listener'] = rule_56;

import rule_57 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/task-schedule';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/task-schedule'] = rule_57;

import rule_58 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/timer';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/timer'] = rule_58;

import rule_59 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/user-task-definition';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/user-task-definition'] = rule_59;

import rule_60 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/user-task-form';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/user-task-form'] = rule_60;

import rule_61 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/variable-name';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/variable-name'] = rule_61;

import rule_62 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/version-tag';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/version-tag'] = rule_62;

import rule_63 from '@orcheng/bpmnlint-plugin-orcheng-compat/rules/orcheng/wait-for-completion';

cache['@orcheng/bpmnlint-plugin-orcheng-compat/wait-for-completion'] = rule_63;

import rule_64 from 'bpmnlint/rules/start-event-required';

cache['bpmnlint/start-event-required'] = rule_64;

import rule_65 from 'bpmnlint/rules/ad-hoc-sub-process';

cache['bpmnlint/ad-hoc-sub-process'] = rule_65;

import rule_66 from 'bpmnlint/rules/conditional-event';

cache['bpmnlint/conditional-event'] = rule_66;

import rule_67 from 'bpmnlint/rules/event-based-gateway';

cache['bpmnlint/event-based-gateway'] = rule_67;

import rule_68 from 'bpmnlint/rules/event-sub-process-typed-start-event';

cache['bpmnlint/event-sub-process-typed-start-event'] = rule_68;

import rule_69 from 'bpmnlint/rules/link-event';

cache['bpmnlint/link-event'] = rule_69;

import rule_70 from 'bpmnlint/rules/no-duplicate-sequence-flows';

cache['bpmnlint/no-duplicate-sequence-flows'] = rule_70;

import rule_71 from 'bpmnlint/rules/sub-process-blank-start-event';

cache['bpmnlint/sub-process-blank-start-event'] = rule_71;

import rule_72 from 'bpmnlint/rules/single-blank-start-event';

cache['bpmnlint/single-blank-start-event'] = rule_72;
