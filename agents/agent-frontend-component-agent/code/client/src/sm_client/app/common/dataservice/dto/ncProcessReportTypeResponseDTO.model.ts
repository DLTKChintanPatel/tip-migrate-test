import {BaseDTO} from "./baseDTO.model";
import {NcProcessReport} from "../domain/ncProcessReport.model";

export interface NcProcessReportTypeResponseDTO extends BaseDTO {
    processRecord?: NcProcessReport;
    typeList?: string[];
}