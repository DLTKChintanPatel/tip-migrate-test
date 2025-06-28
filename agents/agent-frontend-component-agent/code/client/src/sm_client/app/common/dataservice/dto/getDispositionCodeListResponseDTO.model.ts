import { BaseDTO } from '../dto/baseDTO.model';
import { GDispCodes } from '../domain/gDispCodes.model';
import { NcTypDisCdRel } from '../domain/ncTypDisCdRel.model';
export interface GetDispositionCodeListResponseDTO extends BaseDTO {
    gDispCodes?: GDispCodes[];
    gNcTypeToDispCodeList?: NcTypDisCdRel[];
}