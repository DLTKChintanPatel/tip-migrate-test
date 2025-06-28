import { BaseDTO } from "./baseDTO.model";
import { GCaCode } from '../domain/gCaCode.model';

export interface CaCodeListResponseDTO extends BaseDTO {
    caCodeList?: (GCaCode)[];
}