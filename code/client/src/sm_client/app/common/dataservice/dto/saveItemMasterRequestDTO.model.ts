import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterDTO } from '../dto/itemMasterDTO.model';
export interface SaveItemMasterRequestDTO extends BaseDTO {
    gItemMaster?: ItemMasterDTO;
    isUpdating?: boolean;
    isCreating?: boolean;
    isActivate?: boolean;
}