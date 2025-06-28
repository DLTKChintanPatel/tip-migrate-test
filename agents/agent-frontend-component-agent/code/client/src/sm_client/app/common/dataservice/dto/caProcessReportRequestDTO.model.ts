import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface CaProcessReportRequestDTO extends BaseRequestDTO {
    caRptType?: string;
}