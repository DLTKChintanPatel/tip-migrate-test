import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdAssociationAudit } from '../domain/acIdAssociationAudit.model';
export interface AcIdAssociationAuditResponseDTO extends BaseDTO {
    associationAuditRecords?: AcIdAssociationAudit[];
}