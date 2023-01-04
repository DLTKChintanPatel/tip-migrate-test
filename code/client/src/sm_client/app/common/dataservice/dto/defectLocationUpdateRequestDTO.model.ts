import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GDefectLocation } from '../domain/gDefectLocation.model';

export interface DefectLocationUpdateRequestDTO extends BaseRequestDTO {
    defectRecord?: GDefectLocation;
    isNew?: boolean
    isReactivating?: boolean
}