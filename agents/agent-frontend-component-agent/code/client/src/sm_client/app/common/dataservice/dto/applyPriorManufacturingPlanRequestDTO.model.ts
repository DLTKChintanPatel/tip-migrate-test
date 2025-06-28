import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
export interface ApplyPriorManufacturingPlanRequestDTO extends BaseRequestDTO {
    manufacturingPlan?: GManufacturingPlan;
    workOrders?: string[];
}