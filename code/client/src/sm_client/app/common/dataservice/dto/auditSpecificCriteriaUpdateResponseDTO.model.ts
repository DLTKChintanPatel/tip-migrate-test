import { BaseDTO } from '../dto/baseDTO.model';
import { AmCriteria } from '../domain/amCriteria.model';
export interface AuditSpecificCriteriaUpdateResponseDTO extends BaseDTO {
    amCriteria?: AmCriteria;
}