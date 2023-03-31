import { BaseDTO } from '../dto/baseDTO.model';
import { RiToolUsageDTO } from '../dto/riToolUsageDTO.model';
export interface RIAssetUsageListResponseDTO extends BaseDTO {
    riToolUsageDTOList?: RiToolUsageDTO[];
}