import { BaseDTO } from '../dto/baseDTO.model';
import { IpType } from '../domain/ipType.model';
export interface InspectTypeListResponseDTO extends BaseDTO {
    types?: IpType[];
}