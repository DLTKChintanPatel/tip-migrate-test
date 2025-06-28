import { BaseDTO } from '../dto/baseDTO.model';
import { TaskPlanDataDTO } from '../dto/taskPlanDataDTO.model';
export interface NonconformanceTaskLoadResponseDTO extends BaseDTO {
    skillLevels?: string[];
    taskPlanData?: TaskPlanDataDTO[];
    approvalGroups?: string[];
}