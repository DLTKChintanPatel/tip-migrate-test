import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NclineC } from '../domain/nclineC.model';
export interface NclineCListDTO extends NcBaseDTO {
    ncLineCList?: NclineC[];
}