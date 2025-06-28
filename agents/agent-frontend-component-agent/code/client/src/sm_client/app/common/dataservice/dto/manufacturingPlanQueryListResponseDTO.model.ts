import { BaseDTO } from '../dto/baseDTO.model';
import { ManufacturingPlanDTO } from '../dto/manufacturingPlanDTO.model';
export interface ManufacturingPlanQueryListResponseDTO extends BaseDTO {
    manufacturingPlanList?: ManufacturingPlanDTO[];
}