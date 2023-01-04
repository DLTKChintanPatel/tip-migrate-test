import { BaseDTO } from '../dto/baseDTO.model';
import { AuditTrailRecordDTO } from '../dto/auditTrailRecordDTO.model';
export interface AuditTrailResponseDTO extends BaseDTO {
    auditTrailRecords?: AuditTrailRecordDTO[];
}