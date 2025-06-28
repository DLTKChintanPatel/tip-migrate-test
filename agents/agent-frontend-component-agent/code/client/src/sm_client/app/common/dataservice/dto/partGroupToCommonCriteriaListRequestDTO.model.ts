import { BaseDTO } from '../dto/baseDTO.model';
import { PartGroupToCommonCriteriaRequestDTO } from '../dto/partGroupToCommonCriteriaRequestDTO.model';
export interface PartGroupToCommonCriteriaListRequestDTO extends BaseDTO {
    pgToCritList?: PartGroupToCommonCriteriaRequestDTO[];
}