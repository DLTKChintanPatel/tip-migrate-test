import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SFEDashboardSaveOperatorRequestDTO extends BaseRequestDTO {
    workOrderOperationStepsPk?: number;
    operator?: string;
    operationCode?: string;
    partNumber?: string;
    workOrder?: string;
    skillLevel?: string;
    workCenter?: string;
    stepOrderDesc?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    stepSn?: number;
    businessUnit?: string;
    whoModifiedStep?: string;
}