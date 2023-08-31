import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NclineD } from '../domain/nclineD.model';
import { NclineCls } from '../domain/nclineCls.model';
import { NcLineDDTO } from '../dto/ncLineDDTO.model';

export interface NclineDListDTO extends NcBaseDTO {
    ncLineDList?: NclineD[];
    ncLineCls?: NclineCls[];
    overWriteTaskPlan?: boolean;
    fromInterface?: boolean;
    viewLetterList?: NcLineDDTO[];
}