import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { Ncline } from '../domain/ncline.model';
import { NclineC } from '../domain/nclineC.model';
import { NclineD } from '../domain/nclineD.model';
import { NclineCls } from '../domain/nclineCls.model';
import { Nonconform } from '../domain/nonconform.model';
export interface NonconformanceCleanupRequestDTO extends NcBaseDTO {
    ncLineList?: Ncline[];
    ncLineCList?: NclineC[];
    ncLineDList?: NclineD[];
    ncLineClsList?: NclineCls[];
    isNcCreating?: boolean;
    isNcUpdating?: boolean;
    isNcDeleting?: boolean;
    isSerialized?: boolean;
    isLotControlled?: boolean;
    nonconformance?: Nonconform;
}