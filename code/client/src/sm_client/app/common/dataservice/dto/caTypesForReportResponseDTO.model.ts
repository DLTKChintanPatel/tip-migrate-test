import { BaseDTO } from '../dto/baseDTO.model';
export interface CaTypesForReportResponseDTO extends BaseDTO {
    activeCaTypes?: string[];
    allCaTypes?: string[];
}