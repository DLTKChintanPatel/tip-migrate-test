
export interface OpenWOWaitingOperationRoutingRecordResponseDTO {
    workOrder?: string;
    partNumber?: string;
    routeRev?: number;
    stepOrder?: number;
    stepOrderDesc?: string;
    stepOrderSub?: number;
    businessUnit?: string;
    operationCode?: string;
    launchExternalType?: string;
    opControlInspection?: string;
    opControlManufacturing?: string;
    opControlOsp?: string;
    reworkStep?: string;
    selected?: string;
    updated?: string;
    opcodeRevision?: number;
    workOrderRevision?: number;
}