import { DomainBase } from '../domain/domainBase.model';
export interface TmSkillToCourseTemplate extends DomainBase {
    tmSkillToCourseTemplPk?: number;
    skillLevel?: string;
    businessUnit?: string;
    courseId?: string;
}