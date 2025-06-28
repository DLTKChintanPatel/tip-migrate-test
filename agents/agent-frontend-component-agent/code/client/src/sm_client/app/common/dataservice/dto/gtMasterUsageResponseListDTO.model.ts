import { BaseDTO } from '../dto/baseDTO.model';
import { GtMasterUsageResponseDTO } from '../dto/gtMasterUsageResponseDTO.model';
export interface GtMasterUsageResponseListDTO extends BaseDTO {
    gtMasterUsageList?: GtMasterUsageResponseDTO[];
}