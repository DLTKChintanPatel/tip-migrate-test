import {BaseDTO} from "./baseDTO.model";
import {GRepairOrders} from "../domain/gRepairOrders.model";

export interface FindFormRepairOrderResponseDTO extends BaseDTO {
    repairOrderList?: GRepairOrders[];
}