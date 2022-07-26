import { DomainBase } from '../domain/domainBase.model';
export interface GProgramProjectRel extends DomainBase {
    gprogramProjectRelPk?: number;
    programCode?: string;
    project?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}