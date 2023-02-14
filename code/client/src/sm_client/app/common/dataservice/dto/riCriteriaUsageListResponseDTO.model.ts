import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteriaUsageDTO } from '../dto/riCriteriaUsageDTO.model';
export interface RiCriteriaUsageListResponseDTO extends BaseDTO {
    criteriaUsageList?: RiCriteriaUsageDTO[];
}