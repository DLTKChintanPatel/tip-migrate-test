import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NclineCls } from '../domain/nclineCls.model';
export interface NclineClsListDTO extends NcBaseDTO {
    ncLineClsList?: NclineCls[];
}