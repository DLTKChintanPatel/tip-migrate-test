import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ManufacturerSiteListRequestDTO extends BaseRequestDTO {
    manufactureSite?: string;
    manufactureSiteDesc?: string;
}