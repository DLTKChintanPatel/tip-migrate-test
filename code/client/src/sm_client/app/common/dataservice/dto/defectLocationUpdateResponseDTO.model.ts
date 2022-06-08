import { BaseDTO } from './baseDTO.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';

export interface DefectLocationUpdateResponseDTO extends BaseDTO {
    defectRecord?: GDefectLocation;
}