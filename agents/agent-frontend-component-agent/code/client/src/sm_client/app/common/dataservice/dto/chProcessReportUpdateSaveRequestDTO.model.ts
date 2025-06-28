import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ChProcessReportFullDTO} from "./chProcessReportFullDTO.model";

export interface ChProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {
    chProcessReport?: ChProcessReportFullDTO;
    isNew?: boolean;
    isDeleting?: boolean;
}