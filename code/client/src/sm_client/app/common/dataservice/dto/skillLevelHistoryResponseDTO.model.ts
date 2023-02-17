import { BaseDTO } from '../dto/baseDTO.model';
import { GInspSkillLevelAudit } from '../domain/gInspSkillLevelAudit.model';
export interface SkillLevelHistoryResponseDTO extends BaseDTO {
    skillLevelHistoryList?: GInspSkillLevelAudit[];
}