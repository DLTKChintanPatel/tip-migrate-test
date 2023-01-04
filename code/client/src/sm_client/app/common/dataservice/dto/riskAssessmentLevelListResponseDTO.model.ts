import { BaseDTO } from './baseDTO.model';
import { GRiskAssessmentLevel } from '../domain/gRiskAssessmentLevel.model';

export interface RiskAssessmentLevelListResponseDTO extends BaseDTO{
    riskAssessmentLevelList?: (GRiskAssessmentLevel) [];
}