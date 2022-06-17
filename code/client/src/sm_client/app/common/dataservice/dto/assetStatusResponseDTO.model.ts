import { BaseDTO } from './baseDTO.model';


export interface AssetStatusResponseDTO extends BaseDTO {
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
    revisedBy?: string;
    dateRevised?: Date;
    preventCalib?: string;
}