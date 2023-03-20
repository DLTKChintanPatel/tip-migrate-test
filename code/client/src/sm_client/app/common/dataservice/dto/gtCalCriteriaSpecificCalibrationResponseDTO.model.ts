import { BaseDTO } from '../dto/baseDTO.model';
import { GtCalCriteria } from '../domain/gtCalCriteria.model';
export interface GtCalCriteriaSpecificCalibrationResponseDTO extends BaseDTO {
    gtCalCriteria?: GtCalCriteria;
    gtCalCriteriaList?: GtCalCriteria[];
}