import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypDefCdRel } from '../domain/ncTypDefCdRel.model';
export interface GetNcTypeToDefectCodeListResponseDTO extends BaseDTO {
    ncTypeToDefectCodeList?: NcTypDefCdRel[];
}