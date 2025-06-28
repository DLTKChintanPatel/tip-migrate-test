
export interface SmPartStatusHistory {
    srPartNumStatusAuditPk?: number;
    supplierNumber?: string;
    partNumber?: string;
    supplierStatus?: string;
    siteCode?: string;
    whoModified?: string;
    dateModified?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
    businessUnit?: string;
    effectiveFrom?: string;
    effectiveTo?: string;
    updateType?: string;
    supplierRevision?: number;
    srPartNumberStatusPk?: number;
    usesSubTierSuppliers?: string;
    partDesc?: string;
    commRefNum?: string;
}