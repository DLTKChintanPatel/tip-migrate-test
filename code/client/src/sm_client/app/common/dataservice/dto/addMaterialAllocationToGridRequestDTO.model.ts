import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AddMaterialAllocationToGridRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    inventoryItemNumber?: string;
    partNumber?: string;
}