
export interface WorkOrderSnOperationsListRequestDTO {
    workOrder?: string;
    auditTrailRevision?: number;
    businessUnit?: string;
    serialNumList?: string[];
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}