import { BaseInterface } from "../domain/baseInterface.model";

export interface NcListingReportRequestDTO extends BaseInterface{
    businessUnit?: string;
    ncNumber?: string;
    ncPn?: string;
    ncCommodity?: string;
    ncLocation?: string;
    ncWhoResp?: string;
    ncDeptResp?: string;
    ncReceivernumber?: string;
    ncPo?: string;
    ncLn?: number;
    ncSupplier?: string;
    ncFactoryCode?: string;
    customerNumber?: string;
    ncContract?: string;
    ncProject?: string;
    ncPriority?: string;
    ncProgramcode?: string;
    workOrder?: string;
    workCenter?: string;
    groupBy?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    ncStatus?: string[];
    ncTypes?: string[];
    showSqlQuery?: boolean;
    withInactiveTypes?: boolean;
    withLineAndDesc?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}