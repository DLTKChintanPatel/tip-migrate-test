import { BaseDTO } from '../dto/baseDTO.model';
import { TcmInventory } from '../domain/tcmInventory.model';
export interface TCMInventoryListDTO extends BaseDTO {
    inventoryList?: TcmInventory[];
    handlingLifeExpirationDate?: string;
}