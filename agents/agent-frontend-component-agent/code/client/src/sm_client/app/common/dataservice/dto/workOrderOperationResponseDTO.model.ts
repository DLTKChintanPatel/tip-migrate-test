import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderOperationResponseDTO extends BaseDTO {
    workOrder?: string;
    operationCode?: string;
    businessUnit?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    stepQty?: number;
}