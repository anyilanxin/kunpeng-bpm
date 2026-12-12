export const PROPERTY_TYPE = 'property';

export const KUNNG_PROPERTY_TYPE = 'orcheng:property';
export const KUNNG_INPUT_TYPE = 'orcheng:input';
export const ORCHENG_OUTPUT_TYPE = 'orcheng:output';
export const ORCHENG_PROPERTY_TYPE = 'orcheng:property';
export const ORCHENG_TASK_DEFINITION_TYPE_TYPE = 'orcheng:taskDefinition:type';
export const ORCHENG_TASK_DEFINITION = 'orcheng:taskDefinition';
export const ORCHENG_TASK_HEADER_TYPE = 'orcheng:taskHeader';
export const MESSAGE_PROPERTY_TYPE = 'bpmn:Message#property';
export const MESSAGE_ORCHENG_SUBSCRIPTION_PROPERTY_TYPE = 'bpmn:Message#orcheng:subscription#property';
export const SIGNAL_PROPERTY_TYPE = 'bpmn:Signal#property';
export const TIMER_EVENT_DEFINITION_PROPERTY_TYPE = 'bpmn:TimerEventDefinition#property';
export const ORCHENG_CALLED_ELEMENT = 'orcheng:calledElement';
export const ORCHENG_LINKED_RESOURCE_PROPERTY = 'orcheng:linkedResource';
export const ORCHENG_CALLED_DECISION = 'orcheng:calledDecision';
export const ORCHENG_FORM_DEFINITION = 'orcheng:formDefinition';
export const ORCHENG_SCRIPT_TASK = 'orcheng:script';
export const ORCHENG_ASSIGNMENT_DEFINITION = 'orcheng:assignmentDefinition';
export const ORCHENG_PRIORITY_DEFINITION = 'orcheng:priorityDefinition';
export const ORCHENG_AD_HOC = 'orcheng:adHoc';
export const ORCHENG_TASK_SCHEDULE = 'orcheng:taskSchedule';

export const EXTENSION_BINDING_TYPES = [
  MESSAGE_ORCHENG_SUBSCRIPTION_PROPERTY_TYPE,
  ZEBBE_INPUT_TYPE,
  ORCHENG_OUTPUT_TYPE,
  ORCHENG_PROPERTY_TYPE,
  ORCHENG_TASK_DEFINITION_TYPE_TYPE,
  ORCHENG_TASK_DEFINITION,
  ORCHENG_TASK_HEADER_TYPE,
  ORCHENG_CALLED_ELEMENT,
  ORCHENG_LINKED_RESOURCE_PROPERTY,
  ORCHENG_CALLED_DECISION,
  ORCHENG_FORM_DEFINITION,
  ORCHENG_SCRIPT_TASK,
  ORCHENG_ASSIGNMENT_DEFINITION,
  ORCHENG_PRIORITY_DEFINITION,
  ORCHENG_AD_HOC,
  ORCHENG_TASK_SCHEDULE
];

export const TASK_DEFINITION_TYPES = [
  ORCHENG_TASK_DEFINITION_TYPE_TYPE,
  ORCHENG_TASK_DEFINITION
];

export const IO_BINDING_TYPES = [
  ZEBBE_INPUT_TYPE,
  ORCHENG_OUTPUT_TYPE
];

export const MESSAGE_BINDING_TYPES = [
  MESSAGE_PROPERTY_TYPE,
  MESSAGE_ORCHENG_SUBSCRIPTION_PROPERTY_TYPE
];

export const PROPERTY_BINDING_TYPES = [
  PROPERTY_TYPE,
  MESSAGE_PROPERTY_TYPE,
  SIGNAL_PROPERTY_TYPE
];
