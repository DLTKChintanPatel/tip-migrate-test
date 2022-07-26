import { BaseRequestDTO } from "../dto/baseRequestDTO.model";
import { GSampleLevelsDTO } from "./gSampleLevelsDTO.model";

export interface InspectionLevelUpdateRequestDTO extends BaseRequestDTO {
    inspectionLevel?: GSampleLevelsDTO;
    isNew?: boolean;
    isDeleting?: boolean;
}