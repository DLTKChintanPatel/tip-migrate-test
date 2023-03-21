
export interface SupplierPartCertificationDTO {
    srPnCertPk?: number;
    supplierNumber?: string;
    partNumber?: string;
    partDescription?: string;
    certificationFlag?: string;
    loginId?: string;
    changeDate?: string;
    businessUnit?: string;
    siteCode?: string;
    pnCertMtsn?: number;
    pnCertAttachmentGrp?: number;
    pnCertRevCode?: string;
    skipLotApproved?: string;
    mfgPartNumber?: string;
    hostOrganization?: string;
    commentText?: string;
    commentTextChanged?: boolean;
    isDeleting?: boolean;
    isExistInDb?: boolean;
    listIndex?: number;
}