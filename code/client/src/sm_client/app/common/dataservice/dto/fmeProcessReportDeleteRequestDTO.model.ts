import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FmeProcessReportDeleteRequestDTO extends BaseRequestDTO {
    fmeRptType?: string;
}