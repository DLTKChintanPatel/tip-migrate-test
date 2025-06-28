import { BaseDTO } from "./baseDTO.model";
import { GManufacturer } from "../domain/gManufacturer.model";

export interface FindManufacturerResponseDTO extends BaseDTO {
    gManufacturerList?: GManufacturer [];
}