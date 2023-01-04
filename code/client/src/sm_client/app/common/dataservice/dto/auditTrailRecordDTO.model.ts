import { AuditTrailColumnDTO } from '../dto/auditTrailColumnDTO.model';
import { AuditTrailMemoAttachDTO } from '../dto/auditTrailMemoAttachDTO.model';
export interface AuditTrailRecordDTO {
    tableName?: string;
    columnNames?: AuditTrailColumnDTO[];
    memoAttachments?: AuditTrailMemoAttachDTO[];
    rowData?: any[];
}