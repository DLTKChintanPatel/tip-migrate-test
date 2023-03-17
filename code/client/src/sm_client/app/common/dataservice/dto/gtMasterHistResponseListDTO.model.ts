import { BaseDTO } from '../dto/baseDTO.model';
import { GtMasterHistResponseDTO } from '../dto/gtMasterHistResponseDTO.model';
export interface GtMasterHistResponseListDTO extends BaseDTO {
    gtMasterHistList?: GtMasterHistResponseDTO[];
}