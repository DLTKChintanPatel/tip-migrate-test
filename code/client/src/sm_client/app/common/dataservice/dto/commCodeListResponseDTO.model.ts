import { BaseDTO } from '../dto/baseDTO.model';
import { GCommCode } from '../domain/gCommCode.model';
export interface CommCodeListResponseDTO extends BaseDTO {
    commCodeList?: GCommCode[];
}