
export interface RskTrackingReportRequestDTO {
    rskTypeList?: string[];
    rskStatusList?: string[];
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
    rskDrawNum?: string;
    groupBy?: string;
    includeInactiveTypes?: string;
    isReportTypePDF?: string;
    businessUnit?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}