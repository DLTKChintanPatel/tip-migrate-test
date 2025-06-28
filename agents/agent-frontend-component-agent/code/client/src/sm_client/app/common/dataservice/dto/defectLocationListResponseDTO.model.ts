import { BaseDTO } from './baseDTO.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';

export interface DefectLocationListResponseDTO extends BaseDTO {
    defectRecordList?: (GDefectLocation) [];
}