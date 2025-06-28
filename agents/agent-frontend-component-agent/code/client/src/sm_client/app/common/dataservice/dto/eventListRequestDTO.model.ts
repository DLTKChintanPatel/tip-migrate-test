import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface EventListRequestDTO extends BaseRequestDTO {
    eventType?: string;
    description?: string;
}