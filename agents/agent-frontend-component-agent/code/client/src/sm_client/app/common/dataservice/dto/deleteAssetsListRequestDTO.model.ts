import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpToolUsageDTO } from '../dto/ipToolUsageDTO.model';
export interface DeleteAssetsListRequestDTO extends BaseRequestDTO {
    ipToolUsageDTOList?: IpToolUsageDTO[];
}