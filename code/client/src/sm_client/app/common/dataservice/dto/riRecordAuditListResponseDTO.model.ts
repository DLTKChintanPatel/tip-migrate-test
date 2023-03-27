import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecordAudit } from '../domain/riRecordAudit.model';
export interface RiRecordAuditListResponseDTO extends BaseDTO {
    auditList?: RiRecordAudit[];
}