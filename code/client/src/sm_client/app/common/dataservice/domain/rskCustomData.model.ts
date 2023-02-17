import { DomainBase } from '../domain/domainBase.model';
export interface RskCustomData extends DomainBase {
    rskCustomDataPk?: number;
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
    rsksn?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
}