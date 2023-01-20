import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpSkipLot } from '../domain/ipSkipLot.model';
export interface IpSkipLotSaveUpdateRequestResponseDTO extends BaseRequestDTO {
    ipSkipLotRecord?: IpSkipLot;
    newRecord?: boolean;
}