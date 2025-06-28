import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ManufacturingPlanAuditTrailRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
}