import { BaseDTO } from '../dto/baseDTO.model';
import { PurchasingDetailAuditTrailDTO } from '../dto/purchasingDetailAuditTrailDTO.model';
export interface PurchasingDetailAuditTrailResponseDTO extends BaseDTO {
    auditTrail?: PurchasingDetailAuditTrailDTO[];
}