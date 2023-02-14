import { BaseDTO } from '../dto/baseDTO.model';
import { RiCommonCritUsageResponse } from '../dto/riCommonCritUsageResponse.model';
export interface RiCommonCritUsageListResponseDTO extends BaseDTO {
    commonCritUsageList?: RiCommonCritUsageResponse[];
}