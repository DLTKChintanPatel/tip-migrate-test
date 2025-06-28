import { Correct } from '../domain/correct.model';
import { CaTaskPlanDTO } from '../dto/caTaskPlanDTO.model';
export interface SaveCaEscalationDataRequestDTO {
    correct?: Correct;
    caType?: string[];
    canumber?: string;
    nextEscDate?: string;
    selectedNcStatus?: string[];
    businessUnit?: string;
    caTaskPlans?: CaTaskPlanDTO[];
}