import type BaseRenderer from 'diagram-js/lib/draw/BaseRenderer';

export interface ElementTemplateIconRendererConfig {
  /** 业务对象上存放图标 data URL 的扩展属性名，默认 orcheng:modelerTemplateIcon */
  iconProperty?: string;
}

declare class ElementTemplateIconRenderer extends BaseRenderer {
  constructor(
    config?: ElementTemplateIconRendererConfig,
    bpmnRenderer?: any,
    eventBus?: any,
  );
  _bpmnRenderer: any;
  _iconProperty?: string;
  canRender(element: any): boolean;
  drawShape(parentGfx: SVGElement, element: any, attrs?: any): SVGElement;
}

declare const ElementTemplateIconRendererModule: {
  __init__: string[];
  elementTemplateIconRenderer: ['type', typeof ElementTemplateIconRenderer];
};

export declare function getModelerTemplateIcon(
  element: any,
  iconProperty?: string,
): string | undefined;

export default ElementTemplateIconRendererModule;
