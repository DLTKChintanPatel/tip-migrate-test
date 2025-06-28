import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdsBumAudit } from '../domain/acIdsBumAudit.model';
export interface AcIdsBumAuditResponseDTO extends BaseDTO {
    acIdsBumAuditList?: AcIdsBumAudit[];
}