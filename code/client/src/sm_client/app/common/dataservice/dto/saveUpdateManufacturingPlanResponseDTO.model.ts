import { BaseDTO } from '../dto/baseDTO.model';
import { ManufacturingPlanDTO } from '../dto/manufacturingPlanDTO.model';
export interface SaveUpdateManufacturingPlanResponseDTO extends BaseDTO {
    manufacturingPlan?: ManufacturingPlanDTO;
}