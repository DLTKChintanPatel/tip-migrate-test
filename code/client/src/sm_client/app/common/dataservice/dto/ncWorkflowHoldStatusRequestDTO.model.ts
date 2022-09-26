import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcWorkflowHoldStatusRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    serialList?: string[];
    moduleType?: string;
    ncsnList?: number[];
}