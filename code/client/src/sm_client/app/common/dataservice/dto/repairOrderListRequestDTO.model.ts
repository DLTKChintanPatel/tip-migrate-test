import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GRepairOrders } from '../domain/gRepairOrders.model';
export interface RepairOrderListRequestDTO extends BaseRequestDTO {
    repairOrder?: GRepairOrders;
}