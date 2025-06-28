import { BaseDTO } from '../dto/baseDTO.model';
import { AuditListResultDTO } from '../dto/auditListResultDTO.model';
export interface AuditListResponseDTO extends BaseDTO {
    auditResponseDTO?: AuditListResultDTO[];
    totalCount?: number;
}