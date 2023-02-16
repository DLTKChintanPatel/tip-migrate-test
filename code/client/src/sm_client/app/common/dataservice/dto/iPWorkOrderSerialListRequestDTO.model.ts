
export interface IPWorkOrderSerialListRequestDTO {
    workOrder?: string;
    businessUnit?: string;
    partNumber?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    reinspect?: string;
    isFromSFE?: boolean;
}