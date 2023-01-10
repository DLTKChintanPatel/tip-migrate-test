import {BaseDTO} from "./baseDTO.model";

export interface CmTypesForReportResponseDTO extends BaseDTO {
    activeCmTypes?: string[];
    allCmTypes?: string[];
}
