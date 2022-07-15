import { BaseDTO } from "./baseDTO.model";
import { FmeVoidDTO } from "./FfmeVoidDTO.model";


export interface FmeVoidDataResponseDTO extends BaseDTO {
    list?: (FmeVoidDTO)[];
}