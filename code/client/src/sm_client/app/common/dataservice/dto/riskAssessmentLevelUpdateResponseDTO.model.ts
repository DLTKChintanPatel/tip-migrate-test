import { BaseRequestDTO } from './baseRequestDTO.model';

export interface RiskAssessmentLevelUpdateResponseDTO extends BaseRequestDTO{
    griskAssessmentLevelPk?: number;
    riskAssessmentLevel?: string;
    riskAssessmentDescription?: string;
    displayOrder?: number;
    RStatus?: string;
    businessUnit?: string;
    dateRevised?: string;
    revisedBy?: string;
    reactivating?: boolean;
}