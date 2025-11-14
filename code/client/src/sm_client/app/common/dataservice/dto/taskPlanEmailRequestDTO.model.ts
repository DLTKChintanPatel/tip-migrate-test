import { BaseDTO } from './baseDTO.model';
import { NcTaskPlan } from '../domain/ncTaskPlan.model';
import { CaTaskPlan } from '../domain/caTaskPlan.model';

export interface TaskPlanEmailRequestDTO extends BaseDTO {
    ncTaskPlans?: NcTaskPlan[];
    caTaskPlans?: CaTaskPlan[];
}