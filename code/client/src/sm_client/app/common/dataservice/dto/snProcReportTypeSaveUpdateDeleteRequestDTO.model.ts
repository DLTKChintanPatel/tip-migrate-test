import {SnDevHistRpt} from "../domain/snDevHistRpt.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface SnProcReportTypeSaveUpdateDeleteRequestDTO extends BaseRequestDTO {
    snProcRptRec?: SnDevHistRpt;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
}