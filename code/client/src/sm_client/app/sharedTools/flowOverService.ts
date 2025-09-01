import { Injectable } from "@angular/core";
import { ModelTypes } from "../types/tipBasicTypes";
import { getElementToObjectMapping } from "../utils/elementMappingUtils";
import * as lodash from 'lodash';

export type FlowOverParams = {
    source: any,
    sourceType: ModelTypes,
    target: any,
    targetType: ModelTypes,
    sourceUiConfig: any,
    sourceUiConfigType: ModelTypes,
}

@Injectable({
    providedIn: 'root'
})
export class FlowOverService {
    constructor() {}

    /***** TODO:
     * Implement flow over functionalities for text box with attachment type elements.
    */ 
    flowOver(params: FlowOverParams) {
        let elementsToFlow = this.getSourceElementsToFlowOver(params.sourceUiConfig, params.sourceUiConfigType);
        let updatedTarget = this.flowSourceElementsToTarget(params.source, params.sourceType, lodash.cloneDeep(params.target), params.targetType, elementsToFlow);

        return updatedTarget;
    }

    getSourceElementsToFlowOver(uiConfig: any, configType: ModelTypes): string[] {
        let configMap = getElementToObjectMapping(configType);
        let, elementsToFlowOver: string[] = [];

        let elements = Object.keys(configMap);
        elements.forEach(el => {
            if(uiConfig[configMap[el]] && uiConfig[configMap[el]] === 'T') {
                elementsToFlowOver.push(el);
            }
        });
        
        return elementsToFlowOver;
    }

    flowSourceElementsToTarget(source: any, sourceType: ModelTypes, target: any, targetType: ModelTypes, elementsToFlow: string[]) {
        let sourceMap = getElementToObjectMapping(sourceType);
        let targetMap = getElementToObjectMapping(targetType);

        elementsToFlow.forEach(ef => {
            let se = sourceMap[ef];
            let te = targetMap[ef];

            if(se && te) {
                target[te] = lodash.cloneDeep(source[se]);
            }
        });

        return lodash.cloneDeep(target);
    }
}