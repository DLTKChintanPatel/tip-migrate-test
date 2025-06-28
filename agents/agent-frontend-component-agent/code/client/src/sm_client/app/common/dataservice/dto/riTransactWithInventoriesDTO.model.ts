import { BaseDTO } from '../dto/baseDTO.model';
import { RiTransact } from '../domain/riTransact.model';
export interface RiTransactWithInventoriesDTO extends BaseDTO {
    transact?: RiTransact;
    inventoryList?: string[];
}