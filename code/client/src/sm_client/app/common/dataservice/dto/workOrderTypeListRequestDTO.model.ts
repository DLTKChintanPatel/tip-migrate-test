import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface WorkOrderTypeListRequestDTO extends BaseRequestDTO{
    workOrderType?: string;
    workOrderTypeDesc?: string;
    autoAssignSerialNumbers?: string;
    suppressAutoCreateTc?: string;
    updateUidOnReassign?: string;
}