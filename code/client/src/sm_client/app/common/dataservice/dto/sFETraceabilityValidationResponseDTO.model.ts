import { BaseDTO } from '../dto/baseDTO.model';
import { SFETraceabilityMissingDTO } from '../dto/sFETraceabilityMissingDTO.model';
export interface SFETraceabilityValidationResponseDTO extends BaseDTO {
    missingTraceabilityList?: SFETraceabilityMissingDTO[];
}