
import { BaseDTO } from './baseDTO.model';
import { GInspSkillLevel } from '../domain/gInspSkillLevel.model'

export interface  FindFormSkillLevelResponseDTO extends BaseDTO {
    skillLevelList?: GInspSkillLevel[];
}