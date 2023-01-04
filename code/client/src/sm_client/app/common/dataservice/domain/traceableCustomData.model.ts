import { DomainBase } from '../domain/domainBase.model';
export interface TraceableCustomData extends DomainBase {
    traceableCustomDataPk?: number;
    textValue?: string;
    numberValue?: number;
    dateValue?: string;
    textMtsn?: number;
    attachmentGrp?: number;
    startTime?: string;
    endTime?: string;
    elapsedTime?: number;
    whoModified?: string;
    dateModified?: string;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    ulsn?: number;
    ulRev?: number;
    llsn?: number;
}