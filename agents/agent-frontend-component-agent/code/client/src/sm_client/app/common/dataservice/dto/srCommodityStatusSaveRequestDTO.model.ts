
export interface SrCommodityStatusSaveRequestDTO {
    srCommodityStatusPk?: number;
    supplierNumber?: string;
    commRefNum?: string;
    supplierStatus?: string;
    siteCode?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
    isSmCreating?: string;
    isSmUpdating?: string;
}