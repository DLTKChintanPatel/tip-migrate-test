import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SfeBatchDataLabelRequestDTO extends BaseRequestDTO {
    labelHeader?: string;
    workOrder?: string;
    groupNumber?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    operationCode?: string;
    batchNumber?: string;
    gworkOrderOperStepsPk?: number;
    moduleFk?: number;
    moduleRev?: number;
    forSpecificInstruction?: boolean;
}