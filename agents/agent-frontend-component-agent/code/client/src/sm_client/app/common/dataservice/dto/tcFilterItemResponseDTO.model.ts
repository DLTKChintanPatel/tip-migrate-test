import { SnUpperLevelDTO } from '../dto/snUpperLevelDTO.model';
import { LowerLevelResponseDTO } from '../dto/lowerLevelResponseDTO.model';
export interface TcFilterItemResponseDTO {
    snUpperLevel?: SnUpperLevelDTO;
    lowerConfigurationList?: LowerLevelResponseDTO[];
}