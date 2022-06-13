import { GManufacturer } from "../domain/gManufacturer.model";
import { BaseDTO } from "./baseDTO.model";

export interface ManufacturerUpdateResponseDTO extends BaseDTO {
    manufacturer?: GManufacturer;
}