import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterDTO } from './itemMasterDTO.model';
import { GItemMasterHold } from '../domain/gItemMasterHold.model';
export interface CreateOrUpdateItemMasterHoldRequestDTO extends BaseDTO {
    gItemMaster?: ItemMasterDTO;
    gItemMasterHold?: GItemMasterHold;
    operationType?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
}