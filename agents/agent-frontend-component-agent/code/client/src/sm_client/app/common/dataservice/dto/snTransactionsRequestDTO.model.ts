import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SnTransactionsRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    stepOrder?: number;
    subStepOrder?: number;
    workOrder?: string;
}
