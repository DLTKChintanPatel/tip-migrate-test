import { DomainBase } from '../domain/domainBase.model';
export interface GContractProgramRel extends DomainBase {
    gcontractProgramRelPk?: number;
    contract?: string;
    programCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}