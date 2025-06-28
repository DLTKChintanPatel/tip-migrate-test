import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GItemMasterIntControl } from '../domain/gItemMasterIntControl.model';
export interface SaveUpdateIntervalControlRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    intervalControlList?: GItemMasterIntControl[];
}