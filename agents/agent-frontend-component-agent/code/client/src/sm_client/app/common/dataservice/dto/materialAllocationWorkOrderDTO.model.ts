
export interface MaterialAllocationWorkOrderDTO {
    gworkOrdersPk?: number;
    workOrder?: string;
    partNumber?: string;
    orderQty?: number;
    jobdate?: Date;
    schCompleteDate?: Date;
    project?: string;
    partDesc?: string;
    traceBySerialNumber?: string;
    isSerialized?: boolean;
}