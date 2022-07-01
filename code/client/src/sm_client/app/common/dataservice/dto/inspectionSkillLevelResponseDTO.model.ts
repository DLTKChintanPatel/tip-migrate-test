import { GInspSkillLevel } from "../domain/gInspSkillLevel.model";
import { BaseDTO } from "./baseDTO.model";



export interface InspectionSkillLevelResponseDTO extends BaseDTO {
    gInspSkillLevel?: GInspSkillLevel[];
}