import {BaseDTO} from "./baseDTO.model";
import {CmProcessReport} from "../domain/cmProcessReport.model";

export interface CmProcessReportListResponseDTO extends BaseDTO {
    cmProcessReportList?: CmProcessReport[];
}