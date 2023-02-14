import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveUpdateRecordToolUsagesRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    toolNum?: string; 
}