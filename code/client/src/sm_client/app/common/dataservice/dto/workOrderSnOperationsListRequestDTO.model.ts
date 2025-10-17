
export interface WorkOrderSnOperationsListRequestDTO {
    workOrder?: string;
    routeRev?: number;
    businessUnit?: string;
    serialNumList?: string[];
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}