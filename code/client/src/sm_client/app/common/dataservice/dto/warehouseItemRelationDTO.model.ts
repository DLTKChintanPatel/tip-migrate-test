
export interface WarehouseItemRelationDTO {
    partNumber?: string;
    description?: string;
    traceBySerialNumber?: string;
    traceByLotCode?: string;
    traceByShelfLife?: string;
    shelfLife?: number;
    traceByHeatCode?: string;
    traceByTraceCode?: string;
    traceByDateCode?: string;
    itemType?: string;
    whoModified?: string;
    dateModified?: Date;
    rstatus?: string;
    businessUnit?: string;
    warehouse?: string;
}