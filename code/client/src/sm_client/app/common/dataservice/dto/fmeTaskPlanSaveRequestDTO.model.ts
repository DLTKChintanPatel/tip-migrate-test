import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeTaskPlanDTO } from '../dto/fmeTaskPlanDTO.model';
export interface FmeTaskPlanSaveRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    loginId?: string;
    recordBusinessUnit?: string;
    fmeTaskPlans?: FmeTaskPlanDTO[];
    taskPlanComplete?: string;       
    taskPlanCompletedBy?: string;    
    taskPlanDateCompleted?: Date;    
    taskPlanReopening?: string;      
}