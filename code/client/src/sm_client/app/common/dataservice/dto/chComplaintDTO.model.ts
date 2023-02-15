
export interface ChComplaintDTO {
    chsn?: number;
    businessUnit?: string;
    revision?: number;
    chLetter?: string;
    whoModified?: string;
    dateModified?: string;
    chComplaintPk?: number;
    eventLocation?: string;
    dateOfIncident?: string;
    complaintCode?: string;
    deviceSiteLoc?: string;
    eventProbMtsn?: number;
    attachmentGrp?: number;
    popupComplete?: string;
    isTextRevised?: string;
    isPopupRevised?: string;
    isAttachmentRevised?: string;
    lineQty?: number;
    chLetterOrd?: number;
    isLetterDeleted?: string;
    eventProblemDescription?: string;
    chComplaintStdPk?: number;
    dateShipped?: string;
    dateWarrantyExp?: string;
    productGroup?: string;
    productSubGroup?: string;
    elapsedTimeIndicator?: string;
    environment?: string;
    programCode?: string;
}