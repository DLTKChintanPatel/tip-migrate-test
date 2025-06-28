import { DomainBase } from '../domain/domainBase.model';
export interface GProjectIdRelAudit extends DomainBase {
    gprojectIdRelAuditPk?: number;
    loginid?: string;
    project?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    recordStatus?: string;
    contract?: string;
    priority?: string;
}