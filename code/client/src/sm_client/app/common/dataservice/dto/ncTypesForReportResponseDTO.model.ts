import { BaseDTO } from '../dto/baseDTO.model';
export interface NcTypesForReportResponseDTO extends BaseDTO {
    activeNcTypes?: string[];
    allNcTypes?: string[];
}