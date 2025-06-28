import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtResultToolUsage } from '../domain/gtResultToolUsage.model';
export interface GtAssetUsageListSaveDeleteRequestDTO extends BaseRequestDTO {
    gtResultToolUsageList?: GtResultToolUsage[];
}