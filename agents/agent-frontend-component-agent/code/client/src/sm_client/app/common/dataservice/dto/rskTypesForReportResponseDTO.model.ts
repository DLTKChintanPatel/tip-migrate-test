import {BaseDTO} from "./baseDTO.model";

export interface RskTypesForReportResponseDTO extends BaseDTO {
    activeRskTypes?: string[];
    allRskTypes?: string[];
}