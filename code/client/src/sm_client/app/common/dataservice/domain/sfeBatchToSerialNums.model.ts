import { DomainBase } from '../domain/domainBase.model';
export interface SfeBatchToSerialNums extends DomainBase {
    sfeBatchToSerialNumsPk?: number;
    sfeBatchRecordsPk?: number;
    gSerialAssignPk?: number;
    whoModified?: string;
    dateModified?: string;
    rStatus?: string;
}