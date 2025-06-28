import { DomainBase } from '../domain/domainBase.model';
export interface CalineCaCo extends DomainBase {
    calineCaCoPk?: number;
    casn?: number;
    caLetter?: string;
    causeCode?: string;
    causeMtsn?: number;
    correctCode?: string;
    correctMtsn?: number;
    revisedBy?: string;
    revisedDate?: string;
    popupComplete?: string;
    preventMtsn?: number;
    attachGrpCause?: number;
    attachGrpCa?: number;
    attachGrpPa?: number;
    businessUnit?: string;
    revision?: number;
    isCauseTextRevised?: string;
    isCaTextRevised?: string;
    isPreventTextRevised?: string;
    caLetterOrd?: number;
    isPopupRevised?: string;
    isCauseAttachmentRevised?: string;
    isCaAttachmentRevised?: string;
    isPaAttachmentRevised?: string;
    rcaDefined?: string;
    rcaPerformedBy?: string;
    dateRcaDefined?: string;
    pcaDefined?: string;
    pcaPerformedBy?: string;
    datePcaDefined?: string;
    detailTaskPlanReq?: string;
    preventiveAction?: string;
    correctiveAction?: string;
    actionDueDate?: string|Date;
    isLetterDeleted?: string;
    firstPassYield?: string;
    firstPassApprovalDate?: string|Date;
    costOfQuality?: number;
    humanFactorCategory?: string;
    humanFactorContribution?: string;
    subtierSupplier?: string;
    causeDescription?: string;
    correctiveActionDescription?: string;
    preventiveActionDescription?: string;

    
    containImplemented?: string;
    containPerformedBy?: string;
    dateContainComplete?: string;
    dateContainmentDue?: string|Date;
    containMtsn?: number;
    containAttachmentGrp?: number;
    isContainTextRevised?: string;
    isContainAttachmentRevised?: string;
    containmentText?: string;

    isCurrentlyBeingModified?:string
}