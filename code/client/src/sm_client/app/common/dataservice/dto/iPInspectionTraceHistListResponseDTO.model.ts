import { BaseDTO } from '../dto/baseDTO.model';
import { IpTraceableHistoryResponseDTO } from '../dto/ipTraceableHistoryResponseDTO.model';
export interface IPInspectionTraceHistListResponseDTO extends BaseDTO {
    ipTraceHistsList?: IpTraceableHistoryResponseDTO[];
}