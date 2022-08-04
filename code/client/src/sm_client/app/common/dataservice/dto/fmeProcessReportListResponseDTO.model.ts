import {BaseDTO} from "./baseDTO.model";
import {FmeProcessReport} from "../domain/fmeProcessReport.model";

export interface FmeProcessReportListResponseDTO extends BaseDTO{
    fmeProcessReportList?: FmeProcessReport[];
}