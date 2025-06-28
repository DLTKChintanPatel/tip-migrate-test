import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GDefectLocation } from '../domain/gDefectLocation.model';

export interface DefectLocationListRequestDTO extends BaseRequestDTO {
    defectLocation?: GDefectLocation;
}