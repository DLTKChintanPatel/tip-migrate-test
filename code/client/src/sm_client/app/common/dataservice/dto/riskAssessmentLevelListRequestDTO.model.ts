import { BaseRequestDTO } from './baseRequestDTO.model';

export interface RiskAssessmentLevelListRequestDTO extends BaseRequestDTO{
    riskAssessmentLevel?: string;
    riskAssessmentDescription?: string;
    RStatus?: string;
    businessUnit?: string;
}