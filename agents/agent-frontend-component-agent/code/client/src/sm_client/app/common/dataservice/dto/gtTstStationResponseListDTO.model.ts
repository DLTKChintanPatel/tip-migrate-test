import { BaseDTO } from '../dto/baseDTO.model';
import { GtTstStationResponseDTO } from '../dto/gtTstStationResponseDTO.model';
export interface GtTstStationResponseListDTO extends BaseDTO {
    gtTstStationList?: GtTstStationResponseDTO[];
}