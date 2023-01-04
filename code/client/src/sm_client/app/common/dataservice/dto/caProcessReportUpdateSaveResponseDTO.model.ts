import {BaseDTO} from "./baseDTO.model";
import {CaProcessReportFullDTO} from "./caProcessReportFullDTO.model";

export interface CaProcessReportUpdateSaveResponseDTO extends BaseDTO {
    caProcessReportRecord?: CaProcessReportFullDTO;
}