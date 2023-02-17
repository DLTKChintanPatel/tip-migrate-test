import { BaseDTO } from '../dto/baseDTO.model';
import { GTaskPlanDTO } from '../dto/gTaskPlanDTO.model';
export interface GTaskPlanListDTO extends BaseDTO {
    gtaskPlans?: GTaskPlanDTO[];
}