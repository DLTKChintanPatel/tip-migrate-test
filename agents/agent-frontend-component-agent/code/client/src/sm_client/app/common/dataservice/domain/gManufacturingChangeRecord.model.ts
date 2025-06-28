import { DomainBase } from '../domain/domainBase.model';
export interface GManufacturingChangeRecord extends DomainBase {
    manufacturingChangeRecordPk?: number;
    planNumber?: number;
    planRevision?: number;
    changeEvent?: string;
    changed?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    approvalStatus?: string;
}