import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormManufacturerRequestDTO extends BaseRequestDTO {
    manufacturer?: string;
    manufacturerDesc?: string;
    city?: string;
    state?: string;
    country?: string;
    doDaac?: string;
    cageCode?: string;
    duns?: string;
    caoAdp?: string;
    zip?: string;
    issuingAgencyCode?: string;
    enterpriseIdentifier?: string;
}