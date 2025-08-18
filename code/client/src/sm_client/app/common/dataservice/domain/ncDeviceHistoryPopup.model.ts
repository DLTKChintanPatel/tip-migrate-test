import { DomainBase } from '../domain/domainBase.model';

export interface NcDeviceHistoryPopup extends DomainBase {
    ncDeviceHistoryPopupPk?: number;
    ncsn?: number;
    businessUnit?: string;
    ncLetter?: string;
    ncLetterOrd?: number;
    whoModified?: string;
    dateModified?: Date;
    manufactureDate?: Date;
    expirationDate?: Date;
    investRequired?: string;
    investAssignedTo?: string;
    dateInvestAssigned?: Date;
    commentsMtsn?: number;
    attachmentGrp?: number;
    revision?: number;
    
    // non-DB fields
    commentsText?: string;
    isCommentsRevised?: string;
    complaintCode?: string;
    complaintDesc?: string;
}