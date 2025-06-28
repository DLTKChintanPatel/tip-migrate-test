import { BaseDTO } from "./baseDTO.model";
import { GWarehouse } from '../domain/gWarehouse.model';

export interface FindFormWarehouseResponseDTO extends BaseDTO {
    warehouseList?: (GWarehouse)[];
    warehouseNameList?: string[];
}