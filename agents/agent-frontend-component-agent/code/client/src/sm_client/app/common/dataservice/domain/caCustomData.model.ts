import { DomainBase } from '../domain/domainBase.model';
export interface CaCustomData extends DomainBase {
    CaCustomDataPk?: number;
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
    casn?: number;
    caLetter?: string;
    caLine?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
}