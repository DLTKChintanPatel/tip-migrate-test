import { BaseDTO } from '../dto/baseDTO.model';
import { LlCheckRows } from './LlCheckRows.model';
import { LowerLevelRowValidationResponseDTO } from './lowerLevelRowValidationResponseDTO.model';
export interface ValidateLowerLevelResponseDTO extends BaseDTO {
    lowerLevelRowValidationResponseDTO?: LowerLevelRowValidationResponseDTO;
    llPartNumber ?: string;
    llCheckRows ?: LlCheckRows[];

}