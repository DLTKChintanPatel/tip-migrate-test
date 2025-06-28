import { GTaskPlanDTO } from '../dto/gTaskPlanDTO.model';
export interface GTaskPlanUpdateDTO {
    businessUnit?: string;
    sn?: number;
    moduleType?: string;
    loginId?: string;
    restrictTaskCompletion?: string;
    gTaskPlans?: GTaskPlanDTO[];
}