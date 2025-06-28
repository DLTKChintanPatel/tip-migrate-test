import { BaseDTO } from '../dto/baseDTO.model';
import { SnLowerLevelByPnDTO } from '../dto/snLowerLevelByPnDTO.model';
export interface LowerLevelListResponseDTO extends BaseDTO {
    snLowerLevelList?: SnLowerLevelByPnDTO[];
}