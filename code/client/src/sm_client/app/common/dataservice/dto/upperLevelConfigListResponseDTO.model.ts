import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
export interface UpperLevelConfigListResponseDTO extends BaseDTO {
    snUpperLevelList?: SnUpperLevel[];
}