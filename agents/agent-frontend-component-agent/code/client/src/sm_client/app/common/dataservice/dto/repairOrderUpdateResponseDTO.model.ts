import { BaseDTO } from '../dto/baseDTO.model';
import { GRepairOrders } from '../domain/gRepairOrders.model';
export interface RepairOrderUpdateResponseDTO extends BaseDTO {
    repairOrderRecord?: GRepairOrders;
}