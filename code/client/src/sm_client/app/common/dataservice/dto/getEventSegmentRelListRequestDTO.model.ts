import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetEventSegmentRelListRequestDTO extends BaseRequestDTO {
    eventType?: string;
    revision?: number;
}