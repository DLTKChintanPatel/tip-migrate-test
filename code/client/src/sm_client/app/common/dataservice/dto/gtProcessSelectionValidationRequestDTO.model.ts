// RECONCILIATION: Selection validation request DTO for GT Process selection reconciliation
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface GtProcessSelectionValidationRequestDTO extends BaseRequestDTO {
    toolNums: string[];
    radioChoice?: string; // Process choice (C/P)
    status?: string; // Cal or PM status
    strList?: string[]; // PM types for P choice
    scheduledAssetsOnly?: boolean;
    stockRoom?: string;
    toolType?: string;
}