import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ApqProcessReportFullDTO} from "./apqProcessReportFullDTO.model";

export interface ApqProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {
    apqProcessReportRecord?: ApqProcessReportFullDTO;
    isNew?: boolean;
}