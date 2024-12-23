import { DomainBase } from '../domain/domainBase.model';

export interface CaConclusionPopup extends DomainBase {
    caConclusionPopupPk?: number;
    casn?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    commentsMtsn?: number;
    attachmentGrp?: number;
    revision?: number;
    validationRequired?: string;
    verified?: string;
    caEffectivityRequired?: string;
    adverseEffectOnDevice?: string;
    commentsText?: string;
    isCommentsRevised?: string;
}