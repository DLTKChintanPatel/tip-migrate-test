import { GInspSkillLevel } from "../domain/gInspSkillLevel.model";
import { BaseDTO } from "./baseDTO.model";



export interface AuditCriteriaDropDownInfoResponseDTO extends BaseDTO {
    skillLevelList?: GInspSkillLevel[];
}