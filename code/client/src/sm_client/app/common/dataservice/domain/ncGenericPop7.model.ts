import { SupplierPOLineDTO } from "../dto/supplierPOLineDTO.model";
import { DomainBase } from "./domainBase.model";

export interface NcGenericPop7 extends DomainBase {
    ncGenericPop7Pk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    sketchReq?: string;
    desChgReq?: string;
    woReq?: string;
    woNumber?: string;
    majorMinor?: string;
    code?: string;
    hours?: number;
    cost?: number;
    supplierResp?: string;
    supplier?: string;
    poNumber?: string;
    poLine?: number;
    siteCode?: string;
    inspectionCode?: string;
    ncLetterOrd?: number;
    businessUnit?: string;

    //Non-db fields
    supplierPoList?: SupplierPOLineDTO[];
    lineletter?: string;
    siteCodeDesc?: string;
    inspectionCodeDesc?: string;
}