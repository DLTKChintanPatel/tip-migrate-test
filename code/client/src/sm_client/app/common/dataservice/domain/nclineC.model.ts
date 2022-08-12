import { DomainBase } from '../domain/domainBase.model';
export interface NclineC extends DomainBase {
    nclineCPk?: number;
    ncsn?: number;
    ncLetter?: string;
    corrCode?: string;
    caCode?: string;
    correctMtsn?: number;
    causeMtsn?: number;
    loginid?: string;
    ndate?: string;
    ncLetterOrd?: number;
    popupComplete?: string;
    attachGrpCause?: number;
    attachGrpCa?: number;
    businessUnit?: string;
    revision?: number;
    isCauseTextRevised?: string;
    isCaTextRevised?: string;
    isPopupRevised?: string;
    isCauseAttachmentRevised?: string;
    isCaAttachmentRevised?: string;
    isLetterDeleted?: string;
    subtierSupplier?: string;
    causeDescription?: string;
    correctiveActionDescription?: string;
    isLetterUpdating?: string;
}