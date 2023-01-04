import { BaseDTO } from '../dto/baseDTO.model';
import { AmCriteria } from '../domain/amCriteria.model';
export interface GetAuditSpecificCriteriaListResponseDTO extends BaseDTO {
    amCriteriaList?: AmCriteria[];
}