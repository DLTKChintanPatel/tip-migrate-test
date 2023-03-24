import { BaseDTO } from '../dto/baseDTO.model';
import { LowerLevelRowValidationResponseDTO } from './lowerLevelRowValidationResponseDTO.model';
export interface ValidateLowerLevelResponseDTO extends BaseDTO {
    lowerLevelRowValidationResponseDTO?: LowerLevelRowValidationResponseDTO;
}