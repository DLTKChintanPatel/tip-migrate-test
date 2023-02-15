import { DomainBase } from '../domain/domainBase.model';
export interface ChComplaint extends DomainBase {
    chComplaintPk?: number;
    chsn?: number;
    businessUnit?: string;
    eventLocation?: string;
    dateOfIncident?: string;
    complaintCode?: string;
    deviceSiteLoc?: string;
    eventProbMtsn?: number;
    whoModified?: string;
    dateModified?: string;
    attachmentGrp?: number;
    popupComplete?: string;
    revision?: number;
    isTextRevised?: string;
    isPopupRevised?: string;
    isAttachmentRevised?: string;
    chLetter?: string;
    lineQty?: number;
    chLetterOrd?: number;
    isLetterDeleted?: string;
    eventProblemDescription?: string;
}