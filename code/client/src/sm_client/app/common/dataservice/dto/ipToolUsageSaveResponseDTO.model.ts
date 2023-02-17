import { BaseDTO } from '../dto/baseDTO.model';
import { IpToolUsageDTO } from '../dto/ipToolUsageDTO.model';
export interface IpToolUsageSaveResponseDTO extends BaseDTO {
    ipToolUsage?: IpToolUsageDTO;
}