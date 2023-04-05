import { GtTstStationRequestDTO } from '../dto/gtTstStationRequestDTO.model';
import { BaseDTO } from './baseDTO.model';
export interface GtTstStationRequestListDTO extends BaseDTO {
    toolNum?: string;
    gtTstStationRequestList?: GtTstStationRequestDTO[];
    singleSelection?: boolean;
}