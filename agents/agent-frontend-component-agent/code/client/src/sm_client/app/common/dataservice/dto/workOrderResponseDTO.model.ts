import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { GWorkOrderType } from '../domain/gWorkOrderType.model';
export interface WorkOrderResponseDTO extends BaseDTO {
    workOrder?: GWorkOrders;
    workOrderType?: GWorkOrderType;
    updatedWorkOrderList?: GWorkOrders[];
}