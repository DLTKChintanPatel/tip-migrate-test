import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AuditTypeHistoryRequestDTO extends BaseRequestDTO {
    auditTypeCode?: string;
}