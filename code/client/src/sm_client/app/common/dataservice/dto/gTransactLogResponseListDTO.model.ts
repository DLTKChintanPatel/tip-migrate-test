import { BaseDTO } from "./baseDTO.model";
import { GTransactLogResponseDTO } from "./gTransactLogResponseDTO.model";

export interface GTransactLogResponseListDTO extends BaseDTO {
    gtransactLogList?: (GTransactLogResponseDTO)[];
}