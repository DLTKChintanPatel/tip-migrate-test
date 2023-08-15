import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { TraceableElementDTO } from '../dto/traceableElementDTO.model';
export interface UpdateTraceSplitResponseDTO extends NcBaseDTO {
    serialMaster?: TraceableElementDTO[];
}