import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface RiSpecCriteriaListResponseDTO extends BaseDTO {
    riCriteriaRecords?: RiCriteria[];
}