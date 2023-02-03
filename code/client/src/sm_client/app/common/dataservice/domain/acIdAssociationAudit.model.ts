import { DomainBase } from '../domain/domainBase.model';
export interface AcIdAssociationAudit extends DomainBase {
    acIdAssociationAuditPk?: number;
    loginid?: string;
    association?: string;
    associationType?: string;
    dateModified?: string;
    whoModified?: string;
    recordStatus?: string;
}