import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterDTO } from '../dto/itemMasterDTO.model';
import {BaseRequestDTO} from "./baseRequestDTO.model";
export interface SaveItemMasterRequestDTO extends BaseDTO, BaseRequestDTO {
    gItemMaster?: ItemMasterDTO;
    isUpdating?: boolean;
    isCreating?: boolean;
    isActivate?: boolean;
}
