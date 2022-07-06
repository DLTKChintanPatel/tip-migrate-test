import {BaseDTO} from "./baseDTO.model";
import {ChManufacturerSite} from "../domain/chManufacturerSite.model";

export interface ManufacturerSiteListResponseDTO extends BaseDTO {
    manufacturerSiteList?: ChManufacturerSite[];
}