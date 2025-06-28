import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface EventAuditAtRevisionRequestDTO extends BaseRequestDTO {
    eventType?: string;
    revision?: number;
}