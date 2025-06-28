import { BaseDTO } from '../dto/baseDTO.model';
import { GItemMasterIntControl } from '../domain/gItemMasterIntControl.model';
export interface GetIntervalControlResponseDTO extends BaseDTO {
    intervalControlList?: GItemMasterIntControl[];
}