import { DomainBase } from '../domain/domainBase.model';
export interface SfePriority extends DomainBase {
    sfePriorityPk?: number;
    workOrder?: string;
    prioritySn?: number;
    businessUnit?: string;
    dateAdded?: string;
    addedBy?: string;
    dateModified?: string;
    whoModified?: string;
    priority?: string;
}