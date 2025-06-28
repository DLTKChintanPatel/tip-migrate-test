import { NcTaskPlanDTO } from '../dto/ncTaskPlanDTO.model';
export interface NcTaskPlanUpdateDTO {
    businessUnit?: string;
    ncsn?: number;
    loginId?: string;
    restrictTaskCompletion?: string;
    ncTaskPlans?: NcTaskPlanDTO[];
    letters?: string[];
    lineNumbers?: number[];
    performActionBasedOnSetup?: boolean;
}