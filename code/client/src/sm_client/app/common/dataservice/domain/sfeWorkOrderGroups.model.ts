import { DomainBase } from '../domain/domainBase.model';
export interface SfeWorkOrderGroups extends DomainBase {
    sfeWorkOrderGroupsPk?: number;
    groupNumber?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    groupQuantity?: number;
    groupStatus?: string;
    businessUnit?: string;
    snsn?: number;
    startLoginId?: string;
    stopLoginId?: string;
    startDateTime?: string;
    stopDateTime?: string;
    batchNumber?: string;
    groupNoteMtsn?: number;
    groupNoteAttachGrp?: number;
    serialNum?: string;
}