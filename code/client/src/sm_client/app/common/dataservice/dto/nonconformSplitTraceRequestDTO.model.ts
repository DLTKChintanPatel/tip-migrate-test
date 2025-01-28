import { RequestDTO } from '../dto/requestDTO.model';
import { TraceableElementDTO } from '../dto/traceableElementDTO.model';
export interface NonconformSplitTraceRequestDTO extends RequestDTO {
    ncsn?: number;
    businessUnit?: string;
    splitToSingle?: string;
    splitList?: TraceableElementDTO[];
    splitFromDisposition?: boolean;
    copyNcTaskPlan?: boolean;
}