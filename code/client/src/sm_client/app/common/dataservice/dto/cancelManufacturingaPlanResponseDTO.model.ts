import { BaseDTO } from '../dto/baseDTO.model';
import { ManufacturingPlanDTO } from '../dto/manufacturingPlanDTO.model';
export interface CancelManufacturingaPlanResponseDTO extends BaseDTO {
    manufacturingPlan?: ManufacturingPlanDTO;
    workOrderList?: string[];
}