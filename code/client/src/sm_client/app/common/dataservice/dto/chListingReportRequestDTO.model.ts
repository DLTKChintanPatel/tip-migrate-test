
export interface ChListingReportRequestDTO {
    chTypeList?: string[];
    groupBy?: string;
    chnumber?: string;
    partNumber?: string;
    customer?: string;
    assignedTo?: string;
    department?: string;
    dateFrom?: string;
    dateTo?: string;
    businessUnit?: string;
    statusList?: string[];
    showSql?: boolean;
    reportOption?: string;
}