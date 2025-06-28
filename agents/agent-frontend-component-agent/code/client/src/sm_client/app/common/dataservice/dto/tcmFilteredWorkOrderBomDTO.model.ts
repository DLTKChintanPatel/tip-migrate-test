
export interface TcmFilteredWorkOrderBomDTO {
    workOrder?: string;
    stepOrder?: number;
    traceByLotCode?: string;
    traceBySN?: string;
    traceByShelfLife?: string;
    project?: string;
    task?: string;
    partNumber?: string;
    partDesc?: string;
    requiredQty?: number;
    designRev?: string;
    findNumber?: string;
    planningGroup?: string;
    llsn?: number;
    taskId?: number;
    projectId?: number;
    wareHouse?: string;
    snBomLowerPk?: number;
    availableQuantity?: number;
}