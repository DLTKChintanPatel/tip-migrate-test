import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMaster } from '../domain/gItemMaster.model';
export interface SaveItemMasterMassUpdateResponseDTO extends BaseDTO {
    itemMasterList?: GItemMaster[];
}