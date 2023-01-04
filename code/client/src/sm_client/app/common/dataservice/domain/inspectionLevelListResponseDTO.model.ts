import { BaseDTO } from "../dto/baseDTO.model";
import { GSampleLevelsDTO } from "./gSampleLevelsDTO.model";

export interface InspectionLevelListResponseDTO extends BaseDTO {
    inspectionLevelList?: (GSampleLevelsDTO)[];
}