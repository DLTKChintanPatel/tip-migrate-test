import { BaseDTO } from '../dto/baseDTO.model';
import { IpSkipLot } from '../domain/ipSkipLot.model';
export interface IpSkipLotListResponseDTO extends BaseDTO {
    ipSkipLotList?: IpSkipLot[];
}