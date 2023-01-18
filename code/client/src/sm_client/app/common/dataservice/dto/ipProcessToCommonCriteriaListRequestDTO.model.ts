import { IpProcessToCommonCriteriaRequestDTO } from '../dto/ipProcessToCommonCriteriaRequestDTO.model';
import { BaseRequestDTO } from './baseRequestDTO.model';
export interface IpProcessToCommonCriteriaListRequestDTO extends BaseRequestDTO {
    processToCritList?: IpProcessToCommonCriteriaRequestDTO[];
}