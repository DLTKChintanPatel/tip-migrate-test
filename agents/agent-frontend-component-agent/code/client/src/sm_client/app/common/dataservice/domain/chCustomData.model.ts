import { DomainBase } from '../domain/domainBase.model';
export interface ChCustomData extends DomainBase {
    ChCustomDataPk?: number;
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
    chsn?: number;
    chLetter?: string;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
}