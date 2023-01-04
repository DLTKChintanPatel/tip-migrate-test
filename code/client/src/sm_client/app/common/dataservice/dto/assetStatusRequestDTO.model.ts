import { BaseRequestDTO } from './baseRequestDTO.model';


export interface AssetStatusRequestDTO extends BaseRequestDTO {
    gtStatusCode?: string;
    statusDesc?: string;
    preventModUsage?: string;
    businessUnit?: string;
    preventTransChkOut?: string;
    recalcCalDueChkOutEmp?: string;
    recalcCalDueChkOutSup?: string;
    recalcCalDueTransOut?: string;
    status?: string;
    preventToolsFromReport?: string;
    isNew?: boolean;
    preventCalib?: string;
}