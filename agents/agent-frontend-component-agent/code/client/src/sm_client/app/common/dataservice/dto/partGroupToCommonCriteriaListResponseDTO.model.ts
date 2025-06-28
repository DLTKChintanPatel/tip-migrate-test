import { BaseDTO } from '../dto/baseDTO.model';
import { PartGroupToCommonCriteriaResponseDTO } from '../dto/partGroupToCommonCriteriaResponseDTO.model';
export interface PartGroupToCommonCriteriaListResponseDTO extends BaseDTO {
    criteriaList?: PartGroupToCommonCriteriaResponseDTO[];
}