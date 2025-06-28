
export interface BaseSupplierRequestDTO {
    loginId?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    supplierNumber?: string;
    siteCode?: string;
    manageSupplierBySiteCode?: boolean;
    defaultBusinessUnitSiteCode?: string;
}