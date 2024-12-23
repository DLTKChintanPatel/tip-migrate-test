import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SerialNumberByStepRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    minStepSn?: number;
    fetchByStep?: boolean;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}