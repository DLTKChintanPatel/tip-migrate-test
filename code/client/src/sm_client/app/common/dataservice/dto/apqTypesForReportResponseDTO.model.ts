import {BaseDTO} from "./baseDTO.model";

export interface ApqTypesForReportResponseDTO extends BaseDTO {
    activeApqTypes?: string[];
    allApqTypes?: string[];
}