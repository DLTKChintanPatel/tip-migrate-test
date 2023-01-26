import { DomainBase } from '../domain/domainBase.model';
export interface TmSkillToPrereqSkill extends DomainBase {
    tmSkillToPrereqSkillPk?: number;
    skillLevel?: string;
    businessUnit?: string;
    prereqSkill?: string;
    origBusinessUnit?: string;
    skillLevelDesc?: string;
}