import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiResultToolUsage } from '../domain/riResultToolUsage.model';
export interface RiAssetUsageListSaveRequestDTO extends BaseRequestDTO {
    riResultToolUsageList?: RiResultToolUsage[];
}