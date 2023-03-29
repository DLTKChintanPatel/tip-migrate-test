import { BaseDTO } from '../dto/baseDTO.model';
import { IpResultToolUsageHist } from '../domain/ipResultToolUsageHist.model';
export interface IpResultToolUsageHistResponseDTO extends BaseDTO {
    ipResultToolUsageHistList?: IpResultToolUsageHist[];
}