import { BaseDTO } from '../dto/baseDTO.model';
import { ApqPwadmin } from '../domain/apqPwadmin.model';
import { GCategory } from '../domain/gCategory.model';
import { GRiskAssessmentLevel } from '../domain/gRiskAssessmentLevel.model';
export interface ApqAuxiliaryDataResponseDTO extends BaseDTO {
    apqPwadmin?: ApqPwadmin;
    categoryList?: GCategory[];
    riskAssessmentLevelList?: GRiskAssessmentLevel[];
}