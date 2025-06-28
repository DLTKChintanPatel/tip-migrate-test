import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
import { CaTaskPlanDTO } from '../dto/caTaskPlanDTO.model';
export interface CorrectListResponseDTO extends BaseDTO {
    caList?: Correct[];
    caTaskPlans?: CaTaskPlanDTO[];
}