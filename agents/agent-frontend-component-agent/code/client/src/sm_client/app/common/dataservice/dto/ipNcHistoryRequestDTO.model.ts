import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpNcHistoryRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    ncStatus?: string;
}