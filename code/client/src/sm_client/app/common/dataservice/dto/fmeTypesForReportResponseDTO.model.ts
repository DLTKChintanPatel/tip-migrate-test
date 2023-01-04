import { BaseDTO } from '../dto/baseDTO.model';
export interface FmeTypesForReportResponseDTO extends BaseDTO {
    activeFmeTypes?: string[];
    allFmeTypes?: string[];
}