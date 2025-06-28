import { DomainBase } from '../domain/domainBase.model';
export interface AmAuditToCrit extends DomainBase {
    amAuditToCritPk?: number;
    auditTypeCode?: string;
    critCode?: string;
    critCodeOrder?: number;
    businessUnit?: string;
    origBusinessUnit?: string;
    rStatus?: string;
    dateModified?: string;
    whoModified?: string;
    critDesc?: string;
}