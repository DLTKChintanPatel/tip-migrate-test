import { BaseDTO } from "./baseDTO.model";
import { StandardRemarkDTO } from "./standardRemarkDTO.model";


export interface StandardRemarkResponseDTO extends BaseDTO {
    standardRemarks?: StandardRemarkDTO[];
}