import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ComplaintCodeListRequestDTO extends BaseRequestDTO{
    complaintCode?: string;
    complaintDesc?: string;
    rStatus?: string;
    businessUnit?: string;
    queryLbu?: boolean;
}