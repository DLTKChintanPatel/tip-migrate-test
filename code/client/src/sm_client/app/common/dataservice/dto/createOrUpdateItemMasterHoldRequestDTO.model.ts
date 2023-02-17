import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMaster } from '../domain/gItemMaster.model';
import { GItemMasterHold } from '../domain/gItemMasterHold.model';
export interface CreateOrUpdateItemMasterHoldRequestDTO extends BaseDTO {
    gItemMaster?: GItemMaster;
    gItemMasterHold?: GItemMasterHold;
    operationType?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
}