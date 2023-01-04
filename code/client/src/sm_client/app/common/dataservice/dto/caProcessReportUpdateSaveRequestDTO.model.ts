import {BaseRequestDTO} from "./baseRequestDTO.model";
import {CaProcessReportFullDTO} from "./caProcessReportFullDTO.model";

export interface CaProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {
    caProcessReportRecord?: CaProcessReportFullDTO;
    isNew?: boolean;
}