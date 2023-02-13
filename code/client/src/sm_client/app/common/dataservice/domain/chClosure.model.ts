import { DomainBase } from '../domain/domainBase.model';
export interface ChClosure extends DomainBase {
    chClosurePk?: number;
    chsn?: number;
    businessUnit?: string;
    closeMtsn?: number;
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
    shipDate?: string;
    trackingNumber?: string;
    customerNotified?: string;
    clsCommentsText?: string;
}