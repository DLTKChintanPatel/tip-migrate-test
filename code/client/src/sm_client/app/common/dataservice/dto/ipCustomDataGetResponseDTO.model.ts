import { BaseDTO } from '../dto/baseDTO.model';
import { IpCustomData } from '../domain/ipCustomData.model';
export interface IpCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: IpCustomData[];
}