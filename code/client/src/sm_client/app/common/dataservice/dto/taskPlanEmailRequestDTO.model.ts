import { BaseDTO } from './baseDTO.model';
import { NcTaskPlan } from '../domain/ncTaskPlan.model';

export interface TaskPlanEmailRequestDTO extends BaseDTO {
    ncTaskPlans?: NcTaskPlan[];
}