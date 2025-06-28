import {BaseRequestDTO} from "./baseRequestDTO.model";
import {CmProcessReportFullDTO} from "./cmProcessReportFullDTO.model";

export interface CmProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {
    cmProcessReportRecord?: CmProcessReportFullDTO;
    isNew?: boolean;
}