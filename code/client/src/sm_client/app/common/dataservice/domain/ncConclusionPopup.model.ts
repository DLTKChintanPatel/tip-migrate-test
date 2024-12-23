import { DomainBase } from '../domain/domainBase.model';
export interface NcConclusionPopup extends DomainBase {
    ncConclusionPopupPk?: number;
    ncsn?: number;
    businessUnit?: string;
    ncLetter?: string;
    lineNumber?: number;
    ncLetterOrd?: number;
    whoModified?: string;
    dateModified?: string;
    commentsMtsn?: number;
    attachmentGrp?: number;
    revision?: number;
    methodCode?: string;
    resultCode?: string;
    conclusionCode?: string;
    remedialActionCode?: string;
    commentsText?: string;
    isCommentsRevised?: string;
}