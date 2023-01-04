import {BaseDTO} from "./baseDTO.model";
import {RskProcessReport} from "../domain/rskProcessReport.model";

export interface RskProcessReportUpdateSaveResponseDTO extends BaseDTO{
    rskProcessReportRecord?: RskProcessReport;
}