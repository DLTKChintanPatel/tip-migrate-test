import { BaseDTO } from '../dto/baseDTO.model';
import { GRepairOrders } from '../domain/gRepairOrders.model';
export interface RepairOrderListResponseDTO extends BaseDTO {
    repairOrderList?: GRepairOrders[];
}