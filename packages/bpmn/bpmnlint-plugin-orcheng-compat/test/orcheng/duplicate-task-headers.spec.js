const RuleTester = require('bpmnlint/lib/testers/rule-tester');

const rule = require('../../rules/orcheng/duplicate-task-headers');

const {
  createDefinitions,
  createModdle,
  createProcess
} = require('../helper');

const { ERROR_TYPES } = require('../../rules/utils/element');

const valid = [
  {
    name: 'service task',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `))
  },
  {
    name: 'send task',
    moddleElement: createModdle(createProcess(`
      <bpmn:sendTask id="SendTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:sendTask>
    `))
  },
  {
    name: 'user task',
    moddleElement: createModdle(createProcess(`
      <bpmn:userTask id="UserTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:userTask>
    `))
  },
  {
    name: 'business rule task',
    moddleElement: createModdle(createProcess(`
      <bpmn:businessRuleTask id="BusinessRuleTask_1">
        <bpmn:extensionElements>
          <orcheng:taskDefinition type="foo" />
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:businessRuleTask>
    `))
  },
  {
    name: 'script task',
    moddleElement: createModdle(createProcess(`
      <bpmn:scriptTask id="ScriptTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:scriptTask>
    `))
  },
  {
    name: 'message throw event',
    moddleElement: createModdle(createProcess(`
      <bpmn:intermediateThrowEvent id="MessageEvent_1">
        <bpmn:messageEventDefinition id="MessageEventDefinition_1" />
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="key1" />
            <orcheng:header key="key2" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:intermediateThrowEvent>
    `))
  },
  {
    name: 'service task (non-executable process)',
    config: { version: '8.2' },
    moddleElement: createModdle(createDefinitions(`
      <bpmn:process id="Process_1">
        <bpmn:serviceTask id="ServiceTask_1">
          <bpmn:extensionElements>
            <orcheng:taskHeaders>
              <orcheng:header key="foo" />
              <orcheng:header key="foo" />
            </orcheng:taskHeaders>
          </bpmn:extensionElements>
        </bpmn:serviceTask>
      </bpmn:process>
    `))
  }
];

const invalid = [
  {
    name: 'service task',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: {
      id: 'ServiceTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'ServiceTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'service task (multiple duplicates)',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: [
      {
        id: 'ServiceTask_1',
        message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
        path: null,
        paths: [
          [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
          [ 'extensionElements', 'values', 0, 'values', 1, 'key' ],
          [ 'extensionElements', 'values', 0, 'values', 2, 'key' ]
        ],
        data: {
          type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
          node: 'orcheng:TaskHeaders',
          parentNode: 'ServiceTask_1',
          duplicatedProperty: 'key',
          duplicatedPropertyValue: 'foo',
          properties: [
            'orcheng:Header',
            'orcheng:Header',
            'orcheng:Header'
          ],
          propertiesName: 'values'
        }
      }
    ]
  },
  {
    name: 'service task (multiple duplicates)',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
            <orcheng:header key="bar" />
            <orcheng:header key="bar" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: [
      {
        id: 'ServiceTask_1',
        message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
        path: null,
        paths: [
          [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
          [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
        ],
        data: {
          type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
          node: 'orcheng:TaskHeaders',
          parentNode: 'ServiceTask_1',
          duplicatedProperty: 'key',
          duplicatedPropertyValue: 'foo',
          properties: [
            'orcheng:Header',
            'orcheng:Header'
          ],
          propertiesName: 'values'
        }
      },
      {
        id: 'ServiceTask_1',
        message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <bar>',
        path: null,
        paths: [
          [ 'extensionElements', 'values', 0, 'values', 2, 'key' ],
          [ 'extensionElements', 'values', 0, 'values', 3, 'key' ]
        ],
        data: {
          type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
          node: 'orcheng:TaskHeaders',
          parentNode: 'ServiceTask_1',
          duplicatedProperty: 'key',
          duplicatedPropertyValue: 'bar',
          properties: [
            'orcheng:Header',
            'orcheng:Header'
          ],
          propertiesName: 'values'
        }
      }
    ]
  },
  {
    name: 'service task (no key)',
    moddleElement: createModdle(createProcess(`
      <bpmn:serviceTask id="ServiceTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header />
            <orcheng:header />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:serviceTask>
    `)),
    report: {
      id: 'ServiceTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <undefined>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'ServiceTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: undefined,
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'send task',
    moddleElement: createModdle(createProcess(`
      <bpmn:sendTask id="SendTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:sendTask>
    `)),
    report: {
      id: 'SendTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'SendTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'user task',
    moddleElement: createModdle(createProcess(`
      <bpmn:userTask id="UserTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:userTask>
    `)),
    report: {
      id: 'UserTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'UserTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'business rule task',
    moddleElement: createModdle(createProcess(`
      <bpmn:businessRuleTask id="BusinessRuleTask_1">
        <bpmn:extensionElements>
          <orcheng:taskDefinition type="foo" />
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:businessRuleTask>
    `)),
    report: {
      id: 'BusinessRuleTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 1, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 1, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'BusinessRuleTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'script task',
    moddleElement: createModdle(createProcess(`
      <bpmn:scriptTask id="ScriptTask_1">
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:scriptTask>
    `)),
    report: {
      id: 'ScriptTask_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'ScriptTask_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  },
  {
    name: 'message throw event',
    moddleElement: createModdle(createProcess(`
      <bpmn:intermediateThrowEvent id="MessageEvent_1">
        <bpmn:messageEventDefinition id="MessageEventDefinition_1" />
        <bpmn:extensionElements>
          <orcheng:taskHeaders>
            <orcheng:header key="foo" />
            <orcheng:header key="foo" />
          </orcheng:taskHeaders>
        </bpmn:extensionElements>
      </bpmn:intermediateThrowEvent>
    `)),
    report: {
      id: 'MessageEvent_1',
      message: 'Properties of type <orcheng:Header> have property <key> with duplicate value of <foo>',
      path: null,
      paths: [
        [ 'extensionElements', 'values', 0, 'values', 0, 'key' ],
        [ 'extensionElements', 'values', 0, 'values', 1, 'key' ]
      ],
      data: {
        type: ERROR_TYPES.PROPERTY_VALUE_DUPLICATED,
        node: 'orcheng:TaskHeaders',
        parentNode: 'MessageEvent_1',
        duplicatedProperty: 'key',
        duplicatedPropertyValue: 'foo',
        properties: [
          'orcheng:Header',
          'orcheng:Header'
        ],
        propertiesName: 'values'
      }
    }
  }
];

RuleTester.verify('task-headers', rule, {
  valid,
  invalid
});