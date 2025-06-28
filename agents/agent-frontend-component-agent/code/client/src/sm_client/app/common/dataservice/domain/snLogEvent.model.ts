import { DomainBase } from '../domain/domainBase.model';
export interface SnLogEvent extends DomainBase {
    snLogEventPk?: number;
    uuid?: string;
    partNumber?: string;
    serialNumber?: string;
    workOrder?: string;
    eventType?: string;
    eventRevision?: number;
    eventDate?: string;
    intervalItemHours?: number;
    incrIntervalItemUse?: string;
    commentsMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    RStatus?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    commentsText?: string;
}