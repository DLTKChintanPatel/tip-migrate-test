
export interface GtAssetHistoryDTO {
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    toolNum?: string;
    location?: string;
    workOrder?: string;
    checkedInBy?: string;
    checkedOutBy?: string;
    shipperNumber?: string;
    dateShipperFrom?: Date;
    dateShipperTo?: Date;
    factoryCode?: string;
    workCenter?: string;
    supplier?: string;
    siteCode?: string;
    locationCode?: string;
    gtype?: string;
    stockRoom?: string;
    groupBy?: boolean;
    transaction?: string;
    project?: string;
    businessUnit?: string;
    description?: string;
    showSqlQuery?: boolean;
    toAddedDate?: Date;
    isReportTypePDF?: boolean;
}