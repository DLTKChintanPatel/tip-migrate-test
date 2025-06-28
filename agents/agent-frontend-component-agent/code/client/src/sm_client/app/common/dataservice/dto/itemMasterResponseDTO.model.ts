import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterDTO } from '../dto/itemMasterDTO.model';
import { ImCustomData } from '../domain/imCustomData.model';
export interface ItemMasterResponseDTO extends BaseDTO {
    itemMaster?: ItemMasterDTO;
    flowableCustomElements?: ImCustomData[];
}