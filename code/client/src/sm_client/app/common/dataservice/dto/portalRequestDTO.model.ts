export interface PortalRequestDTO {
    loginId?: string;
    supplier?: string;
    customer?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    siteCode?: string;
    activateSupplierBySiteCode?: boolean;
    recordStatus?: string;
    dmsn?: number;
    ccLoginId?: string;
}