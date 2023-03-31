import { BaseDTO } from '../dto/baseDTO.model';
import { SnLogEventSummaryDTO } from '../domain/snLogEventSummaryDTO.model';
export interface LogEventSummaryListResponseDTO extends BaseDTO {
    summaryList?: SnLogEventSummaryDTO[];
}