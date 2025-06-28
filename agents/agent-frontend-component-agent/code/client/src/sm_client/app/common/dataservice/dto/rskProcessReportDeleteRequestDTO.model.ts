import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface RskProcessReportDeleteRequestDTO extends BaseRequestDTO {
    rskRptType?: string;
}