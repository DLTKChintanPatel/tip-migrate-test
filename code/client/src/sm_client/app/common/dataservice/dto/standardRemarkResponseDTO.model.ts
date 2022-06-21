import { BaseDTO } from "./baseDTO.model";
import { StandardRemarkDTO } from "../domain/standardRemarkDTO.model";


export interface StandardRemarkResponseDTO extends BaseDTO {
    standardRemarks?: StandardRemarkDTO[];
}