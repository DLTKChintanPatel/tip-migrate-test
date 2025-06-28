import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqTaskPlanDTO } from '../dto/apqTaskPlanDTO.model';
export interface ApqTaskPlanSaveRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    loginId?: string;
    recordBusinessUnit?: string;
    apqTaskPlans?: ApqTaskPlanDTO[];
}