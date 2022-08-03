import { BaseDTO } from '../dto/baseDTO.model';
import { GInspSkillLevel } from '../domain/gInspSkillLevel.model';
export interface AuditCriteriaDropDownInfoResponseDTO extends BaseDTO {
    skillLevelList?: GInspSkillLevel[];
}
