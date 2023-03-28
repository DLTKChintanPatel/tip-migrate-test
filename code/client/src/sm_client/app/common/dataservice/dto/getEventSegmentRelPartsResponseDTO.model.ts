import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMaster } from '../domain/gItemMaster.model';
export interface GetEventSegmentRelPartsResponseDTO extends BaseDTO {
    itemMasterList?: GItemMaster[];
}