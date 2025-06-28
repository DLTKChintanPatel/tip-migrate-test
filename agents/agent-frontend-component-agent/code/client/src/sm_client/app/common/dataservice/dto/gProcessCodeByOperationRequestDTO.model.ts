import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GProcessCodeByOperationRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}