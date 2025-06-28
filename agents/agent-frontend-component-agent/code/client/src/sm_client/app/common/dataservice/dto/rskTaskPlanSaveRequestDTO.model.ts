import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTaskPlanDTO } from '../dto/rskTaskPlanDTO.model';
export interface RskTaskPlanSaveRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    loginId?: string;
    recordBusinessUnit?: string;
    rskTaskPlans?: RskTaskPlanDTO[];
}