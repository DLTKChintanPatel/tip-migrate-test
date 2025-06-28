import { BaseDTO } from "./baseDTO.model";
import { GWarehouse } from "../domain/gWarehouse.model";

export interface SaveWarehouseRecordResponseDTO extends BaseDTO {
    warehouseRecord?: GWarehouse;
}