import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTaskPlanDTO } from '../dto/fmeTaskPlanDTO.model';
export interface FmeTaskPlanListResponseDTO extends BaseDTO {
    fmeTaskPlanList?: FmeTaskPlanDTO[];
}