import {BaseDTO} from "./baseDTO.model";
import {ChProcessReportFullDTO} from "./chProcessReportFullDTO.model";

export interface ChProcessReportUpdateSaveResponseDTO extends BaseDTO {
    chProcessReport?: ChProcessReportFullDTO;
}