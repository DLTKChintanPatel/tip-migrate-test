import { BaseDTO } from '../dto/baseDTO.model';
import { NclineCls } from '../domain/nclineCls.model';
export interface NcClsLetterResponseDTO extends BaseDTO {
    nclineCls?: NclineCls;
}