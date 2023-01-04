import { BaseInterface } from "./baseInterface.model";

export interface GManufacturer extends BaseInterface {
    GManufacturerPk?: number;
    manufacturer?: string;
    manufacturerDesc?: string;
    businessUnit?: string;
    add1?: string;
    add2?: string;
    add3?: string;
    add4?: string;
    add5?: string;
    city?: string;
    state?: string;
    zip?: string;
    province?: string;
    county?: string;
    country?: string;
    phone?: string;
    fax?: string;
    www?: string;
    doDaax?: string;
    cageCode?: string;
    duns?: string;
    caoAdp?: string;
    RStatus?: string;
    issuingAgencyCode?: string;
    enterpriseIdentifier?: string;
}