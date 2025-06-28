import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface OperationStepForFilter extends BaseRequestDTO {
    stepOrder?: number;
    stepOrderSub?: number;
    operationCode?: string;
}