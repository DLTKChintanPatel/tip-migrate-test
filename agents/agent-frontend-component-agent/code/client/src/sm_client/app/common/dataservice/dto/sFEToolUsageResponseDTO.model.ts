import { BaseDTO } from '../dto/baseDTO.model';
import { SFEToolUsageDTO } from '../dto/sFEToolUsageDTO.model';
import { OpCritRequiredTools } from '../domain/opCritRequiredTools.model';
export interface SFEToolUsageResponseDTO extends BaseDTO {
    sfeToolUsage?: SFEToolUsageDTO[];
    requiredToolsList?: OpCritRequiredTools[];
}