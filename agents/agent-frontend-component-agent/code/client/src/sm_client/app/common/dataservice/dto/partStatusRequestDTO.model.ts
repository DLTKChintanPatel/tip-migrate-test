
export interface PartStatusRequestDTO {
    businessUnit?: string;
    hostOrganization?: string;
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    srCategory?: string;
    manageSupplierBySiteCode?: boolean;
}