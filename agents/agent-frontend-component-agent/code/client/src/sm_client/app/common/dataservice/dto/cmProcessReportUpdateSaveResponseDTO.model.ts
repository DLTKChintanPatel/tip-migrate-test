import {BaseDTO} from "./baseDTO.model";
import {CmProcessReport} from "../domain/cmProcessReport.model";

export interface CmProcessReportUpdateSaveResponseDTO extends BaseDTO {
    cmProcessReportRecord?: CmProcessReport;
}