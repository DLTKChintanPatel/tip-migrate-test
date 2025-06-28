import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
export interface SaveUpdateManufacturingPlanRequestDTO extends BaseRequestDTO {
    manufacturingPlan?: GManufacturingPlan;
    changeCommentsUpdated?: boolean;
    changeCommentsText?: string;
    planCommentsUpdated?: boolean;
    planCommentsText?: string;
    setManufacturingPlanRequired?: boolean;
    planningApprovalType?: string;
    activateOrInactivate?: boolean;
    shopFloorHeaderTextUpdated?: boolean;
    shopFloorHeaderText?: string;
}