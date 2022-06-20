import { BaseInterface } from "../domain/baseInterface.model";

export interface FindSupplierRecordDataDTO extends BaseInterface {
    supplierNumber?: string;
    businessUnit?: string;
    enterprizeIdentifier?: string;
    issuingAgencyCode?: string;
    vName?: string;
    vStatus?: string;
    vType?: string;
    parentVNumber?: string;
    srCategory?: string;
    toolMfgOnly?: string;
    subtierType?: string;
    supplierStatus?: string;
    siteCode?: string;
}