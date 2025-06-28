import { BaseDTO } from '../dto/baseDTO.model';
import { LowerLevelResponseDTO } from '../dto/lowerLevelResponseDTO.model';
export interface TraceableConfigurationLowerLevelAuditTrailRepsonseDTO extends BaseDTO {
    lowerLevelHistList?: LowerLevelResponseDTO[];
}