
export interface ChEvaluationDTO {
    chsn?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    chLetter?: string;
    chEvaluationPk?: number;
    complaintValid?: string;
    complaintCode?: string;
    dateActualReturn?: string;
    ncsn?: number;
    evaluationMtsn?: number;
    attachmentGrp?: number;
    popupComplete?: string;
    isTextRevised?: string;
    isPopupRevised?: string;
    isAttachmentRevised?: string;
    lineQty?: number;
    chLetterOrd?: number;
    returnAuthNumber?: string;
    rplSalesOrderNumber?: string;
    isLetterDeleted?: string;
    defectCode?: string;
    commentsText?: string;
    chEvaluationStdPk?: number;
    costWorkType?: string;
    ncStatus?: string;
    ncnumber?: string;
    casn?: number;
    canRemoveCa?: boolean;
    caStatus?: string;
}