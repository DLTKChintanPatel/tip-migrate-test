import { BaseDTO } from './baseDTO.model';
import { TcmInventory } from '../domain/tcmInventory.model';
export interface TcmInventoryListResponseDTO extends BaseDTO {
    inventoryList?: TcmInventory[];
}