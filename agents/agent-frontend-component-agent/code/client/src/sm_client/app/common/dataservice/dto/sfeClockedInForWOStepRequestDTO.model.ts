export interface SFEClockedInForWOStepRequestDTO {
    businessUnit?: string;
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    loginId?: string;
    allowViewAllWorkOrderTime?: string;
}
