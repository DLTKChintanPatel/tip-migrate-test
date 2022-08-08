import {BaseDTO} from "./baseDTO.model";
import {RskProcessReport} from "../domain/rskProcessReport.model";

export interface RskProcessReportListResponseDTO extends BaseDTO{
    rskProcessReportList?: RskProcessReport[];
}