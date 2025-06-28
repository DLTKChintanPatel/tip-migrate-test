import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
export interface WorkOrderRepairNumListResponseDTO extends BaseDTO {
    workOrderList?: GWorkOrders[];
}