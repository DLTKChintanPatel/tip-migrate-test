import { DomainBase } from '../domain/domainBase.model';
export interface CmCustomData extends DomainBase {
    cmCustomDataPk?: number;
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
    cmsn?: number;
    screenName?: string;
    guiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    cmEngChngReqRelPk?: number;
}