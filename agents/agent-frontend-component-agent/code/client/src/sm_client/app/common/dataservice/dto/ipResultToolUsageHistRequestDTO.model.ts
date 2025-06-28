import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpResultToolUsageHistRequestDTO extends BaseRequestDTO {
    ipsn?: number;
    businessUnit?: string;
}