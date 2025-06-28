import { BaseDTO } from '../dto/baseDTO.model';
import { GtCommCritHistResponseDTO } from '../dto/gtCommCritHistResponseDTO.model';
export interface GtCommCritHistResponseListDTO extends BaseDTO {
    gtCommCritHistResponseList?: GtCommCritHistResponseDTO[];
}