import { DomainBase } from '../domain/domainBase.model';
export interface TmPersonnelBumAudit extends DomainBase {
    tmPersonnelBumAuditPk?: number;
    pisn?: number;
    businessUnit?: string;
    allowBuAccess?: string;
    supervisor?: string;
    deptNum?: string;
    jobCode?: string;
    locationCode?: string;
    workShift?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: string;
    instructor?: string;
    instructorType?: string;
    supplier?: string;
    tmPersonnelBumPk?: number;
}