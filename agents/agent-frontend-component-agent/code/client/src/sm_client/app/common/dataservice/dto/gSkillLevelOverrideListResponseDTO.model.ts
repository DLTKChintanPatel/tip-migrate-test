import { GSkillLevelOverride } from '../domain/gSkillLevelOverride.model';
import { BaseDTO } from './baseDTO.model';

export interface GSkillLevelOverrideListResponseDTO extends BaseDTO {
    gSkillLevelOverrideList?: GSkillLevelOverride[];
}