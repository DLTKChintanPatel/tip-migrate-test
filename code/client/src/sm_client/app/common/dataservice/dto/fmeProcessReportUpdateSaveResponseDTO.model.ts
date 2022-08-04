import {BaseDTO} from "./baseDTO.model";
import {FmeProcessReport} from "../domain/fmeProcessReport.model";

export interface FmeProcessReportUpdateSaveResponseDTO extends BaseDTO {
    fmeProcessReportRecord?: FmeProcessReport;
}