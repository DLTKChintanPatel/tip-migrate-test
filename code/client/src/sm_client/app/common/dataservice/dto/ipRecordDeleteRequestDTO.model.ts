import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpRecordDeleteRequestDTO extends BaseRequestDTO {
    ipsn?: number;
    deleteSpcSession?: boolean;
}