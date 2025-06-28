import { BaseDTO } from '../dto/baseDTO.model';
import { TraceElementQueryResponseObj } from '../dto/traceElementQueryResponseObj.model';
export interface TraceElementStatusQueryResponseDTO extends BaseDTO {
    traceElementStatusList?: TraceElementQueryResponseObj[];
}