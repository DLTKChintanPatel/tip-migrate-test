import { BaseDTO } from '../dto/baseDTO.model';
import { WarehouseItemRelationDTO } from '../dto/warehouseItemRelationDTO.model';
export interface GetWarehouseItemRelationListResponseDTO extends BaseDTO {
    warehouseItemRelationList?: WarehouseItemRelationDTO[];
}