import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeTaskPlanDTO } from '../dto/fmeTaskPlanDTO.model';
export interface FmeTaskPlanSaveRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    loginId?: string;
    recordBusinessUnit?: string;
    fmeTaskPlans?: FmeTaskPlanDTO[];
}