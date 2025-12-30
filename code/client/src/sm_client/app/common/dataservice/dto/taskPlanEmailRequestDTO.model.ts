import { BaseDTO } from './baseDTO.model';
import { NcTaskPlan } from '../domain/ncTaskPlan.model';
import { CaTaskPlan } from '../domain/caTaskPlan.model';
import { ApqTaskPlan } from '../domain/apqTaskPlan.model';
import { RskTaskPlan } from '../domain/rskTaskPlan.model';
import { FmeTaskPlanDTO } from './fmeTaskPlanDTO.model';

export interface TaskPlanEmailRequestDTO extends BaseDTO {
    ncTaskPlans?: NcTaskPlan[];
    caTaskPlans?: CaTaskPlan[];
    apqTaskPlans?: ApqTaskPlan[];
    rskTaskPlans?: RskTaskPlan[];
    fmeTaskPlans?: FmeTaskPlanDTO[];
}