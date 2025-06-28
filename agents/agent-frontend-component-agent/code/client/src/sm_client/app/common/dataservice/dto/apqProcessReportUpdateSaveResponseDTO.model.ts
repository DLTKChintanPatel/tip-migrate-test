import {BaseDTO} from "./baseDTO.model";
import {ApqProcessReport} from "../domain/apqProcessReport.model";

export interface ApqProcessReportUpdateSaveResponseDTO extends BaseDTO {
    apqProcessReportRecord?: ApqProcessReport;
}