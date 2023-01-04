import {BaseDTO} from "./baseDTO.model";
import {ChProcessReportFullDTO} from "./chProcessReportFullDTO.model";

export interface ChProcessReportListResponseDTO extends BaseDTO {
    chProcessReportList?: ChProcessReportFullDTO[];
}