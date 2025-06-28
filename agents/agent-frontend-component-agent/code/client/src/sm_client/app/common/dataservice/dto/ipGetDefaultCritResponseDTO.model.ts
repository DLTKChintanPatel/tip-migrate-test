import { BaseDTO } from '../dto/baseDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
export interface IpGetDefaultCritResponseDTO extends BaseDTO {
    criteria?: IpCriteria;
}