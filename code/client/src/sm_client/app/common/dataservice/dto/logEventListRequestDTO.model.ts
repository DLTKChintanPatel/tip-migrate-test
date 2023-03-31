import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LogEventListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    serialNumber?: string;
    workOrder?: string;
    eventType?: string;
    segment?: string;
    segmentResult?: string;
}