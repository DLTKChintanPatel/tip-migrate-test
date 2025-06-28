
export interface SnOperationsDTO {
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    isNeedsOpControlInsp?: boolean;
    isNeedsOpControlMfg?: boolean;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
}