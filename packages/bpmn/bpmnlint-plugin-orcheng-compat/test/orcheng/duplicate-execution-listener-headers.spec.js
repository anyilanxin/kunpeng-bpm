const RuleTester = require('bpmnlint/lib/testers/rule-tester');

const rule = require('../../rules/orcheng/duplicate-execution-listener-headers');

const {
  createDefinitions,
  createModdle,
  createProcess
} = require('../helper');

const { ERROR_TYPES } = require('../../rules/utils/element');

const valid = [
  {
    name: 'execution listener with unique header keys',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="abc" />
                <orcheng:header key="endpoint" value="endpointValue" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `))
  },
  {
    name: 'execution listener without headers',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener" />
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `))
  },
  {
    name: 'no execution listeners',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1" />
    `))
  },
  {
    name: 'same header key across different listeners (allowed)',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="abc" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
            <orcheng:executionListener eventType="end" type="com.example.EndListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="def" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `))
  },
  {
    name: 'execution listener with duplicate header keys (non-executable process)',
    config: { version: '8.9' },
    moddleElement: createModdle(createDefinitions(`
      <bpmn:process id="Process_1">
        <bpmn:serviceTask id="ServiceTask_1">
          <bpmn:extensionElements>
            <orcheng:executionListeners>
              <orcheng:executionListener eventType="start" type="com.example.StartListener">
                <orcheng:taskHeaders>
                  <orcheng:header key="authToken" value="abc" />
                  <orcheng:header key="authToken" value="def" />
                </orcheng:taskHeaders>
              </orcheng:executionListener>
            </orcheng:executionListeners>
          </bpmn:extensionElements>
        </bpmn:serviceTask>
      </bpmn:process>
    `))
  }
];

const invalid = [
  {
    name: 'execution listener with duplicate header keys',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="abc" />
                <orcheng:header key="authToken" value="def" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: {
      id: 'ServiceTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <authToken>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'ServiceTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'authToken',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'execution listener with multiple duplicate header keys',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:executionListeners>
            <orcheng:executionListener eventType="start" type="com.example.StartListener">
              <orcheng:taskHeaders>
                <orcheng:header key="authToken" value="abc" />
                <orcheng:header key="authToken" value="def" />
                <orcheng:header key="endpoint" value="endpointValue1" />
                <orcheng:header key="endpoint" value="endpointValue2" />
              </orcheng:taskHeaders>
            </orcheng:executionListener>
          </orcheng:executionListeners>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: [
      {
        id: 'ServiceTask_1',
        message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <authToken>',
        path: null,
        paths: [
          [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 0, 'key' ],
          [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 1, 'key' ]
        ],
        data: {
          type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
          node: 'orcheng:TaskHeaders',
          parentNode: 'ServiceTask_1',
          duplicatedProperty: 'key',
          duplicatedPropertyValue: 'authToken',
          properties: [
            'orcheng:Header',
            'orcheng:Header'
          ],
          propertiesName: 'values'
        }
      },
      {
        id: 'ServiceTask_1',
        message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <endpoint>',
        path: null,
        paths: [
          [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 2, 'key' ],
          [ 'extensionElements', 'values', 0, 'listeners', 0, 'headers', 'values', 3, 'key' ]
        ],
        data: {
          type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
          node: 'orcheng:TaskHeaders',
          parentNode: 'ServiceTask_1',
          duplicatedProperty: 'key',
          duplicatedPropertyValue: 'endpoint',
          properties: [
            'orcheng:Header',
            'orcheng:Header'
          ],
          propertiesName: 'values'
        }
      }
    ]
  }
];

RuleTester.verify('duplicate-execution-listener-headers', rule, {
  valid,
  invalid
});
