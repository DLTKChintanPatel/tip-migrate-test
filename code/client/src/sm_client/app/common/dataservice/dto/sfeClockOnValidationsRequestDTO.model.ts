import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SFEClockOnValidationsRequestDTO extends BaseRequestDTO {
    serialNumbers?: string[];
    workOrder?: string;
    partNumber?: string;
    operation?: string;
    stepOrder?: number;
    subStepOrder?: number;
    nextOperation?: string;
    nextStepOrder?: number;
    nextStepOrderSub?: number;
}
