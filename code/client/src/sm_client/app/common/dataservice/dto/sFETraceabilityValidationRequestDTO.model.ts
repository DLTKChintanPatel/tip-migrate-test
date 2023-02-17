import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SFETraceabilityValidationRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationStepOrder?: number;
    operationStepOrderSub?: number;
    serialNumbers?: string[];
}