import { BaseDTO } from './baseDTO.model';
import { GtLocationResponseDTO } from './gtLocationResponseDTO.model';

export interface GtLocationResponseListDTO extends BaseDTO {
    gtLocationList?: GtLocationResponseDTO[];
}
