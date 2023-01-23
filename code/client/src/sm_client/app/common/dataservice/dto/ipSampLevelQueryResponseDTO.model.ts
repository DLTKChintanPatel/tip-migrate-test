import { BaseDTO } from '../dto/baseDTO.model';
import { IpSampLevel } from '../domain/ipSampLevel.model';
export interface IpSampLevelQueryResponseDTO extends BaseDTO {
    ipSampLevelList?: IpSampLevel[];
}