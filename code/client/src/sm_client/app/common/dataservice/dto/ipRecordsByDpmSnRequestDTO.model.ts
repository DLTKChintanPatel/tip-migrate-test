import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpRecordsByDpmSnRequestDTO extends BaseRequestDTO {
    dpmSn?: number;
}