import { BaseDTO } from '../dto/baseDTO.model';
import { IpProcessToCommonCriteriaResponseDTO } from '../dto/ipProcessToCommonCriteriaResponseDTO.model';
export interface IpProcessToCommonCriteriaListResponseDTO extends BaseDTO {
    criteriaList?: IpProcessToCommonCriteriaResponseDTO[];
}