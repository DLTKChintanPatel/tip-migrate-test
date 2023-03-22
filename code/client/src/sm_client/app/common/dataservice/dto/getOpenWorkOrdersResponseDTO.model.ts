import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
export interface GetOpenWorkOrdersResponseDTO extends BaseDTO {
    workOrderList?: GWorkOrders[];
}