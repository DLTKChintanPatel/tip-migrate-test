import { DomainBase } from '../domain/domainBase.model';
export interface GCharMngmntBubbles extends DomainBase {
    gCharMngmntBubblesPk?: number;
    gCharManagementPk?: number;
    bubbleNo?: number;
    bubbleState?: string;
    bubbleType?: string;
    mappedField?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    rStatus?: string;
    revision?: number;
    pageNo?: number;
    bubbleLocation?: string;
    bubbleText?: string;
    charDimProperties?: string;
    critRecordList?: string;
    mappedFieldRelPk?: number;
    bubbleAdditionalProperties?: string;
}