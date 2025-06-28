
export interface SnLowerLevelByPnDTO {
    snUpperLevelpk?: number;
    bomRecordLock?: string;
    ulPartNumber?: string;
    ulPartRev?: string;
    ulPartPlanner?: string;
    ulWorkOrder?: string;
    llUlsn?: number;
    snLowerLevelpk?: number;
    llPartNumber?: string;
    llPartPlanner?: string;
    traceBySerialNumber?: string;
    traceByLotCode?: string;
    traceByDateCode?: string;
    traceByReceiverNumber?: string;
    traceByHeatCode?: string;
    traceByTraceCode?: string;
    traceByWorkOrder?: string;
    traceByUid?: string;
    traceByShelfLife?: string;
    lifeCycleDuration?: number;
    timeControlledItem?: string;
    softwareRequired?: string;
    softwareType?: string;
    itemType?: string;
    traceByInventoryItemNumber?: string;
    businessUnit?: string;
}