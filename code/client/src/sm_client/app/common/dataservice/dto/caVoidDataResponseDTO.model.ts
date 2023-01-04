import { BaseDTO } from "./baseDTO.model";
import { CaVoidDTO } from "./caVoidDTO.model";

export interface CaVoidDataResponseDTO extends BaseDTO {
    list?: (CaVoidDTO)[];
}