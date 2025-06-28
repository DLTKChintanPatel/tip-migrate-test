import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NcHoldRel } from '../domain/ncHoldRel.model';
export interface NcHoldOrReleaseRequestDTO extends NcBaseDTO {
    ncHoldRel?: NcHoldRel;
}