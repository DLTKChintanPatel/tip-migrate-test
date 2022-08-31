import { BaseDTO } from '../dto/baseDTO.model';
import { NcTraceableHistObj } from '../dto/ncTraceableHistObj.model';
export interface NcTraceableHistoryResponseDTO extends BaseDTO {
    traceList?: NcTraceableHistObj[];
}