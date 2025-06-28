import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { TraceableElementDTO } from '../dto/traceableElementDTO.model';
export interface UpdateTraceSplitRequestDTO extends NcBaseDTO {
    newTraceRow?: TraceableElementDTO;
    existingTraceRow?: TraceableElementDTO;
    ncLetter?: string;
}