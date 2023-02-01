import { BaseDTO } from '../dto/baseDTO.model';
import { SecurityGroupAuditTrailDTO } from '../dto/securityGroupAuditTrailDTO.model';
export interface SecurityGroupAuditTrailResponseDTO extends BaseDTO {
    auditTrail?: SecurityGroupAuditTrailDTO[];
}