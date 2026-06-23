import { BaseInterface } from "../domain/baseInterface.model";

export interface NCToCHRelationRequestDTO extends BaseInterface{
    businessUnit?: string;
    ncNumber?: string;
    ncLocation?: string;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}