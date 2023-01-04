import { BaseDTO } from "./baseDTO.model";
import { NcTypeExtDTO } from "./ncTypeExtDTO.model";

export interface NcTypeRecResponseDTO extends BaseDTO {
    ncType?: NcTypeExtDTO;
}