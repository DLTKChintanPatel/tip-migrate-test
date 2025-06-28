import {BaseDTO} from "./baseDTO.model";
import {NcProcessReport} from "../domain/ncProcessReport.model";

export interface NcProcessReportTypeListResponseDTO extends BaseDTO {
    processReportList?: NcProcessReport[];
}