import { DomainBase } from '../domain/domainBase.model';
export interface AmAuditToPn extends DomainBase {
    amAuditToPnPk?: number;
    amsn?: number;
    partNumber?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    partRevision?: string;
    origBusinessUnit?: string;
    description?: string;
}