import { BaseDTO } from '../dto/baseDTO.model';
import { CriteriaUsageDTO } from '../dto/criteriaUsageDTO.model';
export interface CriteriaUsageListResponseDTO extends BaseDTO {
    criteriaUsageList?: CriteriaUsageDTO[];
}