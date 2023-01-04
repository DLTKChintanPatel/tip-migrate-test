import {BaseRequestDTO} from "./baseRequestDTO.model";
import {FmeProcessReportFullDTO} from "./fmeProcessReportFullDTO.model";

export interface FmeProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {
    fmeProcessReportRecord?: FmeProcessReportFullDTO;
    isNew?: boolean;
}