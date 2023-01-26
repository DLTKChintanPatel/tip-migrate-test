import { BaseDTO } from '../dto/baseDTO.model';
import { TcmInventory } from '../domain/tcmInventory.model';
export interface TCMInventorySaveOrUpdateResponseDTO extends BaseDTO {
    inventory?: TcmInventory;
    riLockedBy?: string;
    fname?: string;
    lname?: string;
    inventoryList?: TcmInventory[];
}