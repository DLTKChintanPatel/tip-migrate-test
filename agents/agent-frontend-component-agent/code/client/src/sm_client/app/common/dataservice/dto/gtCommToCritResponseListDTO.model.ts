import { BaseDTO } from '../dto/baseDTO.model';
import { GtCommToCritResponseDTO } from '../dto/gtCommToCritResponseDTO.model';
export interface GtCommToCritResponseListDTO extends BaseDTO {
    gtCommToCritList?: GtCommToCritResponseDTO[];
}