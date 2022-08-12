import { GWarehouse } from "../domain/gWarehouse.model";
import { BaseDTO } from "./baseDTO.model";

export interface GetWarehouseListResponseDTO extends BaseDTO {
    warehouseList?: GWarehouse[];
}