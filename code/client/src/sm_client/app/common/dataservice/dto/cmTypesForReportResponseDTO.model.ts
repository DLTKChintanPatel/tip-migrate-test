import { BaseDTO } from '../dto/baseDTO.model';
export interface CmTypesForReportResponseDTO extends BaseDTO {
    activeCmTypes?: string[];
    allCmTypes?: string[];
}