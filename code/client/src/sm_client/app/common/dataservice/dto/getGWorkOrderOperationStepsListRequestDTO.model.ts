import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetGWorkOrderOperationStepsListRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    operationDesc?: string
    appliesToIp?: string
    appliesToSn?: string
    fromWorkOrderHoldStep?: boolean;
}