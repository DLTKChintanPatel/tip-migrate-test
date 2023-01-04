import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ChManufacturerSite} from "../domain/chManufacturerSite.model";

export interface ManufacturerSiteUpdateRequestDTO extends BaseRequestDTO {
    manufacturerSite?: ChManufacturerSite;
    isNew?: boolean
    isReactivating?: boolean
}