import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
export interface IpUpdateDefaultCritRequestDTO extends BaseRequestDTO {
    critRecord?: IpCriteria;
    parentBu?: string;
}