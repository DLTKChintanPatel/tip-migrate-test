import { BaseDTO } from '../dto/baseDTO.model';
import { CmTaskPlan } from '../domain/cmTaskPlan.model';
export interface CmTaskPlanListResponseDTO extends BaseDTO {
    cmTaskPlanList?: CmTaskPlan[];
}