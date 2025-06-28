import { DomainBase } from '../domain/domainBase.model';
export interface AmCustomData extends DomainBase {
    AmCustomDataPk?: number;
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
    amsn?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
}