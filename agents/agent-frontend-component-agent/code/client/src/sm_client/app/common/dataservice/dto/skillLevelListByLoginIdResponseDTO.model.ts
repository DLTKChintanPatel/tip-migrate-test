import { BaseDTO } from '../dto/baseDTO.model';
import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface SkillLevelListByLoginIdResponseDTO extends BaseDTO {
    skillLevelsByLoginId?: GSkillsToEmp[];
}