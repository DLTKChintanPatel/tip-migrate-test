import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface CmProcessReportDeleteRequestDTO extends BaseRequestDTO {
    cmRptType?: string;
}