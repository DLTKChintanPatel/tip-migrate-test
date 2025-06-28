import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GRepairOrders } from '../domain/gRepairOrders.model';
export interface RepairOrderUpdateRequestDTO extends BaseRequestDTO {
    repairOrderRecord?: GRepairOrders;
    isNew?: boolean;
}