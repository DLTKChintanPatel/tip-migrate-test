import { DomainBase } from '../domain/domainBase.model';
export interface TmSkillToProc extends DomainBase {
    tmSkillToProcPk?: number;
    skillLevel?: string;
    businessUnit?: string;
    appProcedure?: string;
}