import { BaseDTO } from '../dto/baseDTO.model';
import { RskTaskPlanDTO } from '../dto/rskTaskPlanDTO.model';
export interface RskTaskPlanListResponseDTO extends BaseDTO {
    rskTaskPlanList?: RskTaskPlanDTO[];
}