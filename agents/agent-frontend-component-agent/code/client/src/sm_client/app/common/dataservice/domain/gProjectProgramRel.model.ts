import { DomainBase } from '../domain/domainBase.model';
export interface GProjectProgramRel extends DomainBase {
    gprojectProgramRelPk?: number;
    project?: string;
    programCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}