
export interface NcWorkflowHoldSerialsDTO {
    serialNumber?: string;
    ncNumber?: string;
    ncStatus?: string;
    ncType?: string;
    businessUnit?: string;
    ncTypeRev?: number;
    foundStepOrder?: number;
    foundStepOrderSub?: number;
    holdStepOrder?: number;
    holdStepOrderSub?: number;
    reworkStepOrder?: number;
    reworkStepOrderSub?: number;
    hold?: boolean;
    holdFailed?: boolean;
    reworkFailed?: boolean;
}