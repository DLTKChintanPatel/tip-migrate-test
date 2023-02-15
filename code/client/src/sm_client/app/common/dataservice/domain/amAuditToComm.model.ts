import { DomainBase } from '../domain/domainBase.model';
export interface AmAuditToComm extends DomainBase {
    amAuditToCommPk?: number;
    amsn?: number;
    commRefNum?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    origBusinessUnit?: string;
    description?: string;
}