import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpResultToolUsage } from '../domain/ipResultToolUsage.model';
export interface IpAssetUsageListSaveRequestDTO extends BaseRequestDTO {
    ipResultToolUsageList?: IpResultToolUsage[];
}