import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ValidateInventoryForSingleUseItemNumberRequestDTO extends BaseRequestDTO {
    inventoryItemNumber?: string;
    partNumber?: string;
}