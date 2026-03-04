
export interface OpenWOWaitingOperationRoutingRecordResponseDTO {
    workOrder?: string;
    partNumber?: string;
    auditTrailRevision?: number;  // TFS-2434522: Renamed from routeRev to match backend OpenWOWaitingOperationRoutingRecordResponseDTO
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