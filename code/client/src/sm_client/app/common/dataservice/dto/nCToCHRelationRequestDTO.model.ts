import { BaseInterface } from "../domain/baseInterface.model";

export interface NCToCHRelationRequestDTO extends BaseInterface{
    businessUnit?: string;
    ncNumber?: string;
    ncLocation?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: Map<String,Set<String>>;
}