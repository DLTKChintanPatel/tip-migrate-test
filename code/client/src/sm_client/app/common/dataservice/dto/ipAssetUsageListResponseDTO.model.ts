import { BaseDTO } from '../dto/baseDTO.model';
import { IpToolUsageDTO } from '../dto/ipToolUsageDTO.model';
export interface IpAssetUsageListResponseDTO extends BaseDTO {
    ipToolUsageDTOList?: IpToolUsageDTO[];
}