import { DomainBase } from '../domain/domainBase.model';
export interface LabelRiInsp extends DomainBase {
    labelRiInspId?: number;
    businessUnit?: string;
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    partNumber?: string;
    partDesc?: string;
    partRevision?: string;
    supplier?: string;
    shelfLifeExpire?: Date;
    lotQty?: number;
    acceptedQty?: number;
    inspectedBy?: string;
    siteCode?: string;
    wdsProject?: string;
    projectDesc?: string;
    dateCompleted?: Date;
    lotCode?: string;
    uom?: string;
    dateGenerated?: Date;
}