import {BaseDTO} from "./baseDTO.model";
import {SnDevHistRpt} from "../domain/snDevHistRpt.model";

export interface SnProcReportTypeListDTO extends BaseDTO {
    reportTypeList?: SnDevHistRpt[];
}