import { BaseDTO } from './baseDTO.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';

export interface FindFormDefectLocationResponseDTO extends BaseDTO {
    defectLocationList?: (GDefectLocation) [];
}