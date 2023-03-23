import { BaseDTO } from '../dto/baseDTO.model';
import { GtCalCriteriahstResponseDTO } from '../dto/gtCalCriteriahstResponseDTO.model';
export interface GtCalCriteriahstResponseListDTO extends BaseDTO {
    gtCalCriteriahst?: GtCalCriteriahstResponseDTO[];
}