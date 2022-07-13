import { BaseDTO } from './baseDTO.model';
import { UserSkillLevelAccessInfo } from '../domain/userSkillLevelAccessInfo.model';

export interface SkillLevelValidationResponseDTO extends BaseDTO {
    skillList?: UserSkillLevelAccessInfo[];
}