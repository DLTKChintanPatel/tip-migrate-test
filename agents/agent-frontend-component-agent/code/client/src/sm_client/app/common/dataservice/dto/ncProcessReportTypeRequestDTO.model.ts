import {BaseRequestDTO} from "./baseRequestDTO.model";
import {NcProcessReport} from "../domain/ncProcessReport.model";

export interface NcProcessReportTypeRequestDTO extends BaseRequestDTO {
    processRecord?: NcProcessReport;
    headerMemo?: string;
    headerEdited?: boolean;
    introductionMemo?: string;
    introductionEdited?: boolean;
    closingMemo?: string;
    closingEdited?: boolean;
    footerMemo?: string;
    footerEdited?: boolean;
    isNew?: boolean;
    delete?: boolean;
}