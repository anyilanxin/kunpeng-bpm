const RuleTester = require('bpmnlint/lib/testers/rule-tester');

const rule = require('../../rules/orcheng/no-execution-listener-headers');

const {
  createDefinitions,
  createModdle,
  createProcess
} = require('../helper');

const { ERROR_TYPES } = require('../../rules/utils/element');

const valid = [
  {
    name: 'execution listener without headers',
    config: { version: '8.9' },
    moddleElement: createModdle(createProcess(`
      <bpmn:userTask id="UserTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener" />
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:userTask>
    `))
  },
  {
    name: 'user task without execution listener',
    config: { version: '8.9' },
    moddleElement: createModdle(createProcess(`
      <bpmn:userTask id="UserTask_1" />
    `))
  },
  {
    name: 'execution listener with headers (non-executable process)',
    config: { version: '8.9' },
    moddleElement: createModdle(createDefinitions(`
      <bpmn:process id="Process_1">
        <bpmn:userTask id="UserTask_1">
          <bpmn:extensionElements>
            <orcheng:executionListeners>
              <orcheng:executionListener eventType="start" type="com.example.StartListener">
                <orcheng:taskHeaders>
                  <orcheng:header key="authToken" value="abc" />
                </orcheng:taskHeaders>
              </orcheng:executionListener>
            </orcheng:executionListeners>
          </bpmn:extensionElements>
        </bpmn:userTask>
      </bpmn:process>
    `))
  }
];

const invalid = [
  {
    name: 'execution listener with headers (Camunda 8.9)',
    config: { version: '8.9' },
    moddleElement: createModdle(createProcess(`
      <bpmn:userTask id="UserTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="abc" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:userTask>
    `)),
    report: {
      id: 'UserTask_1',
      message: 'Property <orcheng:TaskHeaders> of <orcheng:ExecutionListener> only allowed by Camunda 8.10',
      path: [
        'extensionElements',
        'values',
        0,
        'listeners',
        0,
        'headers'
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_NOT_ALLOWED,
        node: 'orcheng:ExecutionListener',
        parentNode: 'UserTask_1',
        property: 'headers',
        allowedVersion: '8.10'
      }
    }
  }
];

RuleTester.verify('no-execution-listener-headers', rule, {
  valid,
  invalid
});
