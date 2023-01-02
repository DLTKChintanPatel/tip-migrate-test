import {BaseDTO} from "./baseDTO.model";
import {CaProcessReportFullDTO} from "./caProcessReportFullDTO.model";

export interface CaProcessReportListResponseDTO extends BaseDTO {
    caProcessReportList?: CaProcessReportFullDTO[];
}