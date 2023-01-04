import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderRequestDTO extends BaseDTO {
    workOrder?: string;
    businessUnit?: string;
}