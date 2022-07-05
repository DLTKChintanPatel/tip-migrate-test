import {BaseDTO} from "./baseDTO.model";
import {ChManufacturerSite} from "../domain/chManufacturerSite.model";

export interface ManufacturerSiteUpdateResponseDTO extends BaseDTO {
    manufacturerSite?: ChManufacturerSite;
}