import { BaseDTO } from '../dto/baseDTO.model';
import { GtToolUsageDTO } from '../dto/gtToolUsageDTO.model';
export interface GtAssetUsageListResponseDTO extends BaseDTO {
    gtToolUsageDTOList?: GtToolUsageDTO[];
}