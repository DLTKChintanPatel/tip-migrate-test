import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterDTO } from '../dto/itemMasterDTO.model';
export interface SaveItemMasterMassUpdateResponseDTO extends BaseDTO {
    itemMasterList?: ItemMasterDTO[];
}