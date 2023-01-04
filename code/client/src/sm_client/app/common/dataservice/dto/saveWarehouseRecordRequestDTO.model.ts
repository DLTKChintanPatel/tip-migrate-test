import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GWarehouse } from "../domain/gWarehouse.model";

export interface SaveWarehouseRecordRequestDTO extends BaseRequestDTO {
    warehouseRecord?: GWarehouse;
    isNew?: boolean;
}