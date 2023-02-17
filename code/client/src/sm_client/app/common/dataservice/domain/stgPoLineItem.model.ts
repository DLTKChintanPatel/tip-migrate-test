import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgPoLineItem extends StgMasterBase {
    poLineItemId?: number;
    poNumber?: string;
    releaseNum?: number;
    poLine?: number;
    shipmentNum?: number;
    shipmentQty?: number;
    scheduleDate?: Date;
    dateMrpNeeded?: Date;
    dateOrgPromised?: Date;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    supplierPartNumber?: string;
    poLineStatus?: string;
    inspRequired?: string;
    purchaseType?: string;
    purchHeaderNotesMtsn?: number;
    mfgPartNumber?: string;
    contractHeader?: string;
    contractLineItem?: number;
    priorityRating?: string;
    purchaseHeaderText?: string;
    purchaseText?: string;
    processDate?: Date;
}