import { BaseDTO } from "./baseDTO.model";
import { NcVoidDTO } from "./ncVoidDTO.model";

export interface NcVoidDataResponseDTO extends BaseDTO {
    list?: (NcVoidDTO)[];
}