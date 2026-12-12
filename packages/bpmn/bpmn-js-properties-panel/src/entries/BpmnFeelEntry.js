import { FeelEntry } from '@orcheng/properties-panel';
import { withTooltipContainer, withVariableContext } from '../provider/HOCs';

export const BpmnFeelEntry = withVariableContext(withTooltipContainer(FeelEntry));

