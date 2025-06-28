import { BaseDTO } from '../dto/baseDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
export interface IpSpecificCriteriaResponseDTO extends BaseDTO {
    ipCriteriaList?: IpCriteria[];
}