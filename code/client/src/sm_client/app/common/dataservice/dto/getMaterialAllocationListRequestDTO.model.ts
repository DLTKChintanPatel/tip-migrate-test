import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetMaterialAllocationListRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    elementId?: number;
    inventoryItemNumber?: string;
}