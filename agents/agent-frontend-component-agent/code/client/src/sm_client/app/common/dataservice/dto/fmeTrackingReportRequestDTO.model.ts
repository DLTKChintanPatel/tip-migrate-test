
export interface FmeTrackingReportRequestDTO {
    fmeTypeList?: string[];
    fmeStatusList?: string[];
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    dateDueFrom?: string;
    dateDueTo?: string;
    partBuyer?: string;
    planner?: string;
    partNumber?: string;
    modelNumber?: string;
    owner?: string;
    customer?: string;
    supplierNumber?: string;
    siteCode?: string;
    poNumber?: string;
    partCriticalityCode?: string;
    commRefNum?: string;
    productGroup?: string;
    programCode?: string;
    salesOrder?: string;
    project?: string;
    contract?: string;
    poLine?: number;
    fmeDrawNum?: string;
    fmePriority?: string;
    groupBy?: string;
    includeInactiveTypes?: string;
    isReportTypePDF?: string;
    businessUnit?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}