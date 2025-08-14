import { DomainBase } from '../domain/domainBase.model';

export interface NcDeviceHistoryPopup extends DomainBase {
    ncDeviceHistoryPopupPk?: number;
    ncsn?: number;
    businessUnit?: string;
    ncLetter?: string;
    ncLetterOrd?: number;
    whoModified?: string;
    dateModified?: string;
    manufactureDate?: string;
    expirationDate?: string;
    investRequired?: string;
    investAssignedTo?: string;
    dateInvestAssigned?: string;
    commentsMtsn?: number;
    attachmentGrp?: number;
    revision?: number;
    
    // non-DB fields
    commentsText?: string;
    isCommentsRevised?: string;
}