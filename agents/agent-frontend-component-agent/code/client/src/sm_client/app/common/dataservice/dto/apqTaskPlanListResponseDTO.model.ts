import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTaskPlan } from '../domain/apqTaskPlan.model';
export interface ApqTaskPlanListResponseDTO extends BaseDTO {
    apqTaskPlanList?: ApqTaskPlan[];
}