import { DomainBase } from '../domain/domainBase.model';
export interface NcCustomData extends DomainBase {
    NcCustomDataPk?: number;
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
    ncsn?: number;
    ncLetter?: string;
    ncLine?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    docRevision?: number;
    [key: string]: any;
}