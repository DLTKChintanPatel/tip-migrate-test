import { BaseDTO } from './baseDTO.model';
import { NcTaskPlan } from '../domain/ncTaskPlan.model';
import { CaTaskPlan } from '../domain/caTaskPlan.model';
import { ApqTaskPlan } from '../domain/apqTaskPlan.model';

export interface TaskPlanEmailRequestDTO extends BaseDTO {
    ncTaskPlans?: NcTaskPlan[];
    caTaskPlans?: CaTaskPlan[];
    apqTaskPlans?: ApqTaskPlan[];
}