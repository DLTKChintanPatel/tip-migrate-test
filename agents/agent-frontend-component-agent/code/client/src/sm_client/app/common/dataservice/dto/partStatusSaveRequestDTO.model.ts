
export interface PartStatusSaveRequestDTO {
    srPartNumberStatusPk?: number;
    supplierNumber?: string;
    partNumber?: string;
    supplierStatus?: string;
    whoModified?: string;
    siteCode?: string;
    dateModified?: string;
    hostOrganization?: string;
    businessUnit?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    partDesc?: string;
    commRefNum?: string;
    message?: string;
    isSmCreating?: string;
    isSmUpdating?: string;
    usesSubTierSuppliers?: string;
}