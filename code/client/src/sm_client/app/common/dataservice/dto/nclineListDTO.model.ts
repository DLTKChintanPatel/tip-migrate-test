import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { Ncline } from '../domain/ncline.model';
import { NcSerialCreateDTO } from '../dto/ncSerialCreateDTO.model';
import { NclineC } from '../domain/nclineC.model';
export interface NclineListDTO extends NcBaseDTO {
    ncLineList?: Ncline[];
    serialCreate?: NcSerialCreateDTO[];
    ncLineC?: NclineC[];
    fromInterface?: boolean;
    overWriteTaskPlan?: boolean;
}