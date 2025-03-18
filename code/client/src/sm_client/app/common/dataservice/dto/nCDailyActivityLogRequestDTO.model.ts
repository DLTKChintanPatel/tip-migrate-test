import { BaseInterface } from "../domain/baseInterface.model";

export interface NCDailyActivityLogRequestDTO extends BaseInterface{
    businessUnit?: string;
    selectedNcType?: string[];
    dateFrom?: string | Date;
    dateTo?: string | Date;
    ncLocation?: string;
    ncPn?: string;
    ncProgramcode?: string;
    ncFactoryCode?: string;
    ncProject?: string;
    ncContract?: string;
    ncWhoResp?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}