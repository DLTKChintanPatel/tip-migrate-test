import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypDisCdRel } from '../domain/ncTypDisCdRel.model';
export interface GetNcTypeToDispCodeListResponseDTO extends BaseDTO {
    ncTypeToDispCodeList?: NcTypDisCdRel[];
}