
export interface CmTrackingReportRequestDTO {
    cmTypeList?: string[];
    cmStatusList?: string[];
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
    project?: string;
    poLine?: number;
    cmDrawNum?: string;
    groupBy?: string;
    includeInactiveTypes?: string;
    isReportTypePDF?: string;
    businessUnit?: string;
    changeClassification?: string;
    changeDisposition?: string;
    changePriority?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}