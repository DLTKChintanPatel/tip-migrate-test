import { DomainBase } from '../domain/domainBase.model';
export interface SnCustomData extends DomainBase {
    snCustomDataPk?: number;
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
    revision?: number;
    snsn?: number;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    snTransHistSnsn?: number;
    serialNum?: string;
    screenName?: string;
    batchNumber?: string;
    rStatus?: string;
    pieceSequence?: number;
}