
export interface ProcessCapabilityDTO {
    srPCodesPk?: number;
    processCode?: string;
    supplierNumber?: string;
    addDate?: string;
    status?: string;
    statusDescription?: string;
    loginId?: string;
    rstatus?: string;
    businessUnit?: string;
    siteCode?: string;
    processMtsn?: number;
    attachmentGrp?: number;
    origBusinessUnit?: string;
    processDescription?: string;
    commentsText?: string;
    commentsRevised?: boolean;
    isAttachmentRevised?: boolean;
    processSpec?: string;
    processSRev?: string;
    processCategory?: string;
    processIntS?: string;
    processIntSRev?: string;
    hostOrganization?: string;
    isExistInDb?: boolean;
    listIndex?: number;
}