import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevelDTO } from '../dto/snUpperLevelDTO.model';
import { LowerLevelResponseDTO } from '../dto/lowerLevelResponseDTO.model';
export interface TcGetResponseDTO extends BaseDTO {
    snUpperLevel?: SnUpperLevelDTO;
    lowerConfigurationList?: LowerLevelResponseDTO[];
}