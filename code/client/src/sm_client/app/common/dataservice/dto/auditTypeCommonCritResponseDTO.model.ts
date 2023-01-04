import { BaseDTO } from '../dto/baseDTO.model';
import { AmAuditToCrit } from '../domain/amAuditToCrit.model';
export interface AuditTypeCommonCritResponseDTO extends BaseDTO {
    auditTypeToCommonCritList?: AmAuditToCrit[];
}