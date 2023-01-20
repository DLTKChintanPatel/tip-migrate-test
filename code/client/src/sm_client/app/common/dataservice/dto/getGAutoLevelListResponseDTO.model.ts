import { BaseDTO } from '../dto/baseDTO.model';
import { GAutoLevel } from '../domain/gAutoLevel.model';
export interface GetGAutoLevelListResponseDTO extends BaseDTO {
    gAutoLevelList?: GAutoLevel[];
}