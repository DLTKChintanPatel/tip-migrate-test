import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LogEventSummaryListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    serialNumber?: string;
    workOrder?: string;
    eventType?: string;
    segment?: string;
    segmentResult?: string;
}