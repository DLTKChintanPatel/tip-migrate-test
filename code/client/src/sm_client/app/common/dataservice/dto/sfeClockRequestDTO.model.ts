import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SFEClockRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    loginId?: string;
    businessUnit?: string;
    transactType?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}
