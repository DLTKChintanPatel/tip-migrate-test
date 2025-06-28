import { AmTypeToPfCodeRelDTO } from "./amTypeToPfCodeRelDTO.model";
import { BaseDTO } from "./baseDTO.model";

export interface AmTypeToPfCodeRelListResponseDTO extends BaseDTO {
    amTypeToPfCodeRelList?: AmTypeToPfCodeRelDTO[];
}