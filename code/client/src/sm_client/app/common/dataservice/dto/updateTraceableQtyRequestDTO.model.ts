import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { TraceableElementDTO } from '../dto/traceableElementDTO.model';
export interface UpdateTraceableQtyRequestDTO extends NcBaseDTO {
    traceGridDataToSave?: TraceableElementDTO[];
    screenName?: string;
    ncLetter?: string;
}