import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
export interface CancelManufacturingaPlanRequestDTO extends BaseRequestDTO {
    manufacturingPlan?: GManufacturingPlan;
}