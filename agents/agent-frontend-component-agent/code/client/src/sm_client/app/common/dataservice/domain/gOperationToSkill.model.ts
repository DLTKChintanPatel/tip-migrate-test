import { DomainBase } from '../domain/domainBase.model';
export interface GOperationToSkill extends DomainBase {
    goperationToSkillPk?: number;
    operationCode?: string;
    skillLevel?: string;
    businessUnit?: string;
    planNumber?: number;
    planRevision?: number;
    origBusinessUnit?: string;
}