import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevelDTO } from '../dto/snUpperLevelDTO.model';
export interface TcConfigListResponseDTO extends BaseDTO {
    tcList?: SnUpperLevelDTO[];
}