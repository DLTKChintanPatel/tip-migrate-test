
export interface PartStatusResponseDTO {
    srPartNumberStatusPk?: number;
    supplierNumber?: string;
    partNumber?: string;
    supplierStatus?: string;
    whoModified?: string;
    dateModified?: string;
    hostOrganization?: string;
    businessUnit?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    partDesc?: string;
    commRefNum?: string;
    message?: string;
    siteCode?: string;
    usesSubTierSuppliers?: string;
    hostMrpType?: string;
}