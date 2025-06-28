import { BaseDTO } from '../dto/baseDTO.model';
import { CaTaskPlanDTO } from '../dto/caTaskPlanDTO.model';
export interface CaTaskPlanUpdateDTO extends BaseDTO {
    businessUnit?: string;
    casn?: number;
    loginId?: string;
    escNotifyWfl?: number;
    restrictTaskCompletion?: string;
    caTaskPlans?: CaTaskPlanDTO[];
    letters?: string[];
}