const { omit } = require('min-dash');

const camundaCloud10Rules = withConfig({
  'implementation': 'error',
  'called-element': 'error',
  'collapsed-subprocess': 'error',
  'duplicate-task-headers': 'error',
  'element-type': 'error',
  'error-reference': 'error',
  'event-based-gateway-target': 'error',
  'executable-process': 'error',
  'loop-characteristics': 'error',
  'message-reference': 'error',
  'io-mapping': 'error',
  'no-binding-type': 'error',
  'no-business-id': 'error',
  'no-candidate-users': 'error',
  'no-cancel-execution-listener': 'error',
  'no-execution-listener-headers': 'error',
  'no-execution-listeners': 'error',
  'no-expression': 'error',
  'no-job-priority-definition': 'error',
  'no-loop': 'error',
  'no-multiple-none-start-events': 'error',
  'no-priority-definition': 'error',
  'no-propagate-all-parent-variables': 'error',
  'no-task-listeners': 'error',
  'no-task-schedule': 'error',
  'no-template': 'error',
  'no-version-tag': 'error',
  'no-zeebe-properties': 'error',
  'sequence-flow-condition': 'error',
  'start-event-form': 'error',
  'subscription': 'error',
  'timer': 'error',
  'user-task-definition': 'warn',
  'user-task-form': 'error',
  'variable-name': 'error',
  'feel': 'error',
  'feel-compatibility': 'error',
  'bpmnlint/start-event-required': 'error',
}, { version: '1.0' });

const camundaCloud11Rules = withConfig(camundaCloud10Rules, { version: '1.1' });

const camundaCloud12Rules = withConfig(camundaCloud11Rules, { version: '1.2' });

const camundaCloud13Rules = withConfig(camundaCloud12Rules, { version: '1.3' });

const camundaCloud80Rules = withConfig({
  ...omit(camundaCloud13Rules, 'no-template'),
  'connector-properties': 'warn'
}, { version: '8.0' });

const camundaCloud81Rules = withConfig({
  ...omit(camundaCloud80Rules, 'no-zeebe-properties'),
  'inclusive-gateway': 'error'
}, { version: '8.1' });

const camundaCloud82Rules = withConfig({
  ...omit(camundaCloud81Rules, [
    'no-candidate-users',
    'no-propagate-all-parent-variables',
    'no-task-schedule'
  ]),
  'escalation-boundary-event-attached-to-ref': 'error',
  'escalation-reference': 'error',
  'link-event': 'error',
  'no-signal-event-sub-process': 'error',
  'task-schedule': 'error'
}, { version: '8.2' });

const camundaCloud83Rules = withConfig({
  ...omit(camundaCloud82Rules, 'no-signal-event-sub-process'),
  'secrets': 'warn',
  'signal-reference': 'error'
}, { version: '8.3' });

const camundaCloud84Rules = withConfig(
  omit(camundaCloud83Rules, 'collapsed-subprocess'), { version: '8.4' });

const camundaCloud85Rules = withConfig({
  ...omit(camundaCloud83Rules, [
    'collapsed-subprocess'
  ]),
  'wait-for-completion': 'error'
}, { version: '8.5' });

const camundaCloud86Rules = withConfig({
  ...omit(camundaCloud85Rules, [
    'inclusive-gateway',
    'no-binding-type',
    'no-execution-listeners',
    'no-priority-definition',
    'no-version-tag'
  ]),
  'duplicate-execution-listeners': 'error',
  'execution-listener': 'error',
  'no-before-all-execution-listener': 'error',
  'priority-definition': 'error',
  'version-tag': 'error',
}, { version: '8.6' });

const camundaCloud87Rules = withConfig({
  ...camundaCloud86Rules,
  'ad-hoc-sub-process': 'error',
  'no-interrupting-event-subprocess': 'error'
}, { version: '8.7' });

const camundaCloud88Rules = withConfig({
  ...omit(camundaCloud87Rules, [ 'no-task-listeners' ]),
  'agent-tool-documentation': 'warn',
  'agent-tool-output-key': 'warn',
  'agent-fromai-contract': 'error',
  'task-listener': 'error'
}, { version: '8.8' });

const camundaCloud89Rules = withConfig({
  ...camundaCloud88Rules,
  'start-event-form-embedded': 'warn'
}, { version: '8.9' });

const camundaCloud810Rules = withConfig({
  ...omit(camundaCloud89Rules, [
    'no-business-id',
    'no-execution-listener-headers',
    'no-before-all-execution-listener',
    'no-cancel-execution-listener',
    'no-job-priority-definition'
  ]),
  'before-all-execution-listener': 'error',
  'cancel-execution-listener': 'error',
  'duplicate-execution-listener-headers': 'error'
}, { version: '8.10' });

const bpmnlintRules = [
  'bpmnlint/start-event-required'
];

const rules = {
  'ad-hoc-sub-process': './rules/orcheng/ad-hoc-sub-process',
  'agent-fromai-contract': './rules/orcheng/agent-fromai-contract',
  'agent-tool-documentation': './rules/orcheng/agent-tool-documentation',
  'agent-tool-output-key': './rules/orcheng/agent-tool-output-key',
  'before-all-execution-listener': './rules/orcheng/before-all-execution-listener',
  'element-type': './rules/orcheng/element-type',
  'cancel-execution-listener': './rules/orcheng/cancel-execution-listener',
  'called-element': './rules/orcheng/called-element',
  'collapsed-subprocess': './rules/orcheng/collapsed-subprocess',
  'connector-properties': './rules/orcheng/connector-properties',
  'duplicate-execution-listener-headers': './rules/orcheng/duplicate-execution-listener-headers',
  'duplicate-execution-listeners': './rules/orcheng/duplicate-execution-listeners',
  'duplicate-task-headers': './rules/orcheng/duplicate-task-headers',
  'error-reference': './rules/orcheng/error-reference',
  'escalation-boundary-event-attached-to-ref': './rules/orcheng/escalation-boundary-event-attached-to-ref',
  'escalation-reference': './rules/orcheng/escalation-reference',
  'event-based-gateway-target': './rules/orcheng/event-based-gateway-target',
  'executable-process': './rules/orcheng/executable-process',
  'execution-listener': './rules/orcheng/execution-listener',
  'feel': './rules/orcheng/feel',
  'feel-compatibility': './rules/orcheng/feel-compatibility',
  'implementation': './rules/orcheng/implementation',
  'inclusive-gateway': './rules/orcheng/inclusive-gateway',
  'link-event': './rules/orcheng/link-event',
  'loop-characteristics': './rules/orcheng/loop-characteristics',
  'io-mapping': './rules/orcheng/io-mapping',
  'message-reference': './rules/orcheng/message-reference',
  'no-binding-type': './rules/orcheng/no-binding-type',
  'no-business-id': './rules/orcheng/no-business-id',
  'no-before-all-execution-listener': './rules/orcheng/no-before-all-execution-listener',
  'no-candidate-users': './rules/orcheng/no-candidate-users',
  'no-cancel-execution-listener': './rules/orcheng/no-cancel-execution-listener',
  'no-execution-listener-headers': './rules/orcheng/no-execution-listener-headers',
  'no-execution-listeners': './rules/orcheng/no-execution-listeners',
  'no-expression': './rules/orcheng/no-expression',
  'no-interrupting-event-subprocess': './rules/orcheng/no-interrupting-event-subprocess',
  'no-job-priority-definition': './rules/orcheng/no-job-priority-definition',
  'no-loop': './rules/orcheng/no-loop',
  'no-multiple-none-start-events': './rules/orcheng/no-multiple-none-start-events',
  'no-priority-definition': './rules/orcheng/no-priority-definition',
  'no-propagate-all-parent-variables': './rules/orcheng/no-propagate-all-parent-variables',
  'no-signal-event-sub-process': './rules/orcheng/no-signal-event-sub-process',
  'no-task-schedule': './rules/orcheng/no-task-schedule',
  'no-task-listeners': './rules/orcheng/no-task-listeners',
  'no-template': './rules/orcheng/no-template',
  'no-version-tag': './rules/orcheng/no-version-tag',
  'no-zeebe-properties': './rules/orcheng/no-zeebe-properties',
  'priority-definition': './rules/orcheng/priority-definition',
  'secrets': './rules/orcheng/secrets',
  'sequence-flow-condition': './rules/orcheng/sequence-flow-condition',
  'signal-reference': './rules/orcheng/signal-reference',
  'start-event-form': './rules/orcheng/start-event-form',
  'start-event-form-embedded': './rules/orcheng/start-event-form-embedded',
  'subscription': './rules/orcheng/subscription',
  'task-listener': './rules/orcheng/task-listener',
  'task-schedule': './rules/orcheng/task-schedule',
  'timer': './rules/orcheng/timer',
  'user-task-definition': './rules/orcheng/user-task-definition',
  'user-task-form': './rules/orcheng/user-task-form',
  'variable-name': './rules/orcheng/variable-name',
  'version-tag': './rules/orcheng/version-tag',
  'wait-for-completion': './rules/orcheng/wait-for-completion',
  ...bpmnlintRules.reduce((rules, rule) => {
    rules[ rule ] = rule ;
    return rules;
  }, {}),
};

const configs = {
  'camunda-cloud-1-0': {
    rules: camundaCloud10Rules
  },
  'camunda-cloud-1-1': {
    rules: camundaCloud11Rules
  },
  'camunda-cloud-1-2': {
    rules: camundaCloud12Rules
  },
  'camunda-cloud-1-3': {
    rules: camundaCloud13Rules
  },
  'camunda-cloud-8-0': {
    rules: camundaCloud80Rules
  },
  'camunda-cloud-8-1': {
    rules: camundaCloud81Rules
  },
  'camunda-cloud-8-2': {
    rules: camundaCloud82Rules
  },
  'camunda-cloud-8-3': {
    rules: camundaCloud83Rules
  },
  'camunda-cloud-8-4': {
    rules: camundaCloud84Rules
  },
  'camunda-cloud-8-5': {
    rules: camundaCloud85Rules
  },
  'camunda-cloud-8-6': {
    rules: camundaCloud86Rules
  },
  'camunda-cloud-8-7': {
    rules: camundaCloud87Rules
  },
  'camunda-cloud-8-8': {
    rules: camundaCloud88Rules
  },
  'camunda-cloud-8-9': {
    rules: camundaCloud89Rules
  },
  'camunda-cloud-8-10': {
    rules: camundaCloud810Rules
  }
};

module.exports = {
  configs: {
    ...configs,
    'all': {
      rules: Object.keys(rules).reduce((allRules, rule) => {
        return {
          ...allRules,
          [ rule ]: Object.values(configs).reduce((type, { rules }) => {
            if (type) {
              return type;
            }

            if (rules[ rule ]) {
              return Array.isArray(rules[ rule ]) ? rules[ rule ][0] : rules[ rule ];
            }

            return type;
          }, null)
        };
      }, {})
    }
  },
  rules
};

function withConfig(rules, config) {
  let rulesWithConfig = {};

  for (let name in rules) {
    const type = Array.isArray(rules[ name ]) ? rules[ name ][0] : rules[ name ];
    rulesWithConfig[ name ] = [ type, config ];
  }

  return rulesWithConfig;
}
