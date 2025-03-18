import { BaseInterface } from "../domain/baseInterface.model";

export interface NcHistoryReportRequestDTO extends BaseInterface{
    businessUnit?: string;
    ncNumber?: string;
    ncPn?: string;
    ncCommodity?: string;
    ncLocation?: string;
    ncWhoResp?: string;
    ncDeptResp?: string;
    ncPo?: string;
    ncLn?: number;
    ncRecNum?: string;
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
    isReportTypePDF?: boolean;
    includeInactiveTypes?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}