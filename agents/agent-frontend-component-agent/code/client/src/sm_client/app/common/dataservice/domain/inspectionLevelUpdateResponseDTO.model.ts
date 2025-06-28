import { BaseDTO } from "../dto/baseDTO.model";
import { GSampleLevelsDTO } from "./gSampleLevelsDTO.model";

export interface InspectionLevelUpdateResponseDTO extends BaseDTO {
    inspectionLevel?: GSampleLevelsDTO;
}