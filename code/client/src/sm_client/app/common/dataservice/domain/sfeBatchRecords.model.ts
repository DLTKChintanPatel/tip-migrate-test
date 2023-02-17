import { DomainBase } from '../domain/domainBase.model';
export interface SfeBatchRecords extends DomainBase {
    sfeBatchRecordsPk?: number;
    batchNumber?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    quantity?: number;
    status?: string;
    businessUnit?: string;
    snsn?: number;
}