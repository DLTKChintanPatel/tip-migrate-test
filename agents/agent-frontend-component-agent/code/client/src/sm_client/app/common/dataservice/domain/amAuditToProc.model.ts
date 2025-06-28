import { DomainBase } from '../domain/domainBase.model';
export interface AmAuditToProc extends DomainBase {
    amAuditToProcPk?: number;
    amsn?: number;
    processCode?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    origBusinessUnit?: string;
    description?: string;
}