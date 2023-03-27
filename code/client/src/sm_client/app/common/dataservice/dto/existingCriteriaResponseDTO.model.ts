import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtCalCriteria } from '../domain/gtCalCriteria.model';
export interface ExistingCriteriaResponseDTO extends BaseRequestDTO {
    criteriaList?: GtCalCriteria[];
}