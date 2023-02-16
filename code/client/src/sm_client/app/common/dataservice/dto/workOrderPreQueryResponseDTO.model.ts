import { BaseDTO } from '../dto/baseDTO.model';
import { GFracasIdentifier } from '../domain/gFracasIdentifier.model';
import { GWarehouse } from '../domain/gWarehouse.model';
import { GWorkOrderType } from '../domain/gWorkOrderType.model';
export interface WorkOrderPreQueryResponseDTO extends BaseDTO {
    gFracasIdentifierList?: GFracasIdentifier[];
    gWarehouseList?: GWarehouse[];
    typeList?: GWorkOrderType[];
}