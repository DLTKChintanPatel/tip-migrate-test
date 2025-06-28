import { DomainBase } from './domainBase.model';
import { MemoRequestDTO } from '../dto/memoRequestDTO.model';
import { GSkillLevelOverride } from './gSkillLevelOverride.model';

export interface SaveGSkillLevelOverrideRequestDTO extends DomainBase {
    skillLevelOverride?: GSkillLevelOverride;
    memoRequest?: MemoRequestDTO;
}