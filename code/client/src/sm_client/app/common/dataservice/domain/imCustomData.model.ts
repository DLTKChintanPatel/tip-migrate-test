import { DomainBase } from '../domain/domainBase.model';
export interface ImCustomData extends DomainBase {
    imCustomDataPk?: number;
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
    gitemMasterPk?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    docRevision?: number;
}