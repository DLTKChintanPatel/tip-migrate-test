// RECONCILIATION: Selection validation response DTO for GT Process selection reconciliation
import { BaseDTO } from './baseDTO.model';

export interface GtProcessSelectionValidationResponseDTO extends BaseDTO {
    validToolNums: string[];
    invalidToolNums: string[];
}