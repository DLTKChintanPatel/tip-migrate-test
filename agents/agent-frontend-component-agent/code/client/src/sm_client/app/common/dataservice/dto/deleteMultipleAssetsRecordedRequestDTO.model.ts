import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiToolUsageDTO } from '../dto/riToolUsageDTO.model';
export interface DeleteMultipleAssetsRecordedRequestDTO extends BaseRequestDTO {
    riToolUsageDTOList?: RiToolUsageDTO[];
}