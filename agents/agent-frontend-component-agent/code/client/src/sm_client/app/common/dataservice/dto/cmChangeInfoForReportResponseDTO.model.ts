import {BaseDTO} from "./baseDTO.model";

export interface CmChangeInfoForReportResponseDTO extends BaseDTO{
    changeClassificationList?: string[];
    changeDispositionList?: string[];
    changePriorityList?: string[];
}