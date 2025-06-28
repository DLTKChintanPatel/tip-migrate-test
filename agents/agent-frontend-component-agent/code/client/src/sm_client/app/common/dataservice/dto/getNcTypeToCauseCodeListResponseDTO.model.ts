import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypeCcCdRel } from '../domain/ncTypeCcCdRel.model';
export interface GetNcTypeToCauseCodeListResponseDTO extends BaseDTO {
    ncTypeToCauseCodeList?: NcTypeCcCdRel[];
}