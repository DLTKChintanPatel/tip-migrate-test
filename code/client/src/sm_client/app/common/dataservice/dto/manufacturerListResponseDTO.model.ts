import { BaseDTO } from "./baseDTO.model";
import { GManufacturer } from '../domain/gManufacturer.model';

export interface ManufacturerListResponseDTO extends BaseDTO {
    manufacturer?: (GManufacturer)[];
}