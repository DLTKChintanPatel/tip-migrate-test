import { BaseDTO } from '../dto/baseDTO.model';
import { GTaskPlan } from '../domain/gTaskPlan.model';
export interface GTaskLoadResponseDTO extends BaseDTO {
    taskPlanData?: GTaskPlan[];
    approvalGroups?: string[];
}