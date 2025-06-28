import { BaseDTO } from '../dto/baseDTO.model';
import { AmCriteria } from '../domain/amCriteria.model';
export interface GetAmSpecificCriteriaListResponseDTO extends BaseDTO {
    amCriteriaList?: AmCriteria[];
}