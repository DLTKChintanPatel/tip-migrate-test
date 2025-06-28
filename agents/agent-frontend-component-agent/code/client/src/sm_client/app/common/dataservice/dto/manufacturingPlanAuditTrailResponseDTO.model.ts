import { BaseDTO } from '../dto/baseDTO.model';
import { GManufacturingPlanAudit } from '../domain/gManufacturingPlanAudit.model';
export interface ManufacturingPlanAuditTrailResponseDTO extends BaseDTO {
    manufacturingPlanAudits?: GManufacturingPlanAudit[];
}