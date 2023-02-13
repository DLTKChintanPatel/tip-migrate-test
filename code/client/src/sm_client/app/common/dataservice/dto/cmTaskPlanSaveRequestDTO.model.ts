import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmTaskPlanDTO } from '../dto/cmTaskPlanDTO.model';
export interface CmTaskPlanSaveRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    loginId?: string;
    recordBusinessUnit?: string;
    cmTaskPlans?: CmTaskPlanDTO[];
}