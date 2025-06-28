import { DomainBase } from '../domain/domainBase.model';
export interface NclineCls extends DomainBase {
    nclineClsPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    physicalQty?: number;
    closeMtsn?: number;
    loginid?: string;
    ndate?: string;
    popupLnComplete?: string;
    ncLetterOrd?: number;
    popupComplete?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    revision?: number;
    isTextRevised?: string;
    isPopupRevised?: string;
    isAttachmentRevised?: string;
    isLetterDeleted?: string;
    letterAndLine?: string;
    clsCommentsText?: string;
    lineQty?: number;
    isLetterUpdating?: string;
}