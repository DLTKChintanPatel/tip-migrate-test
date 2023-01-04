import { GManufacturer } from "../domain/gManufacturer.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ManufacturerUpdateRequestDTO extends BaseRequestDTO {
    manufacturer?: GManufacturer;
    isNew?: boolean;   
}