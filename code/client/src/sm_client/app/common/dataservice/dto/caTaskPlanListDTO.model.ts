import { BaseDTO } from '../dto/baseDTO.model';
import { CaTaskPlanDTO } from '../dto/caTaskPlanDTO.model';
export interface CaTaskPlanListDTO extends BaseDTO {
    caTaskPlans?: CaTaskPlanDTO[];
}