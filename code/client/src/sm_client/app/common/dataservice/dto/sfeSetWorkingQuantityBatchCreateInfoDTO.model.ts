
export interface SfeSetWorkingQuantityBatchCreateInfoDTO {
    minStepSn?: number;
    remainingQuantity?: number;
    newBatchNumber?: string;
    serialAssignPkList?: number[];
    operationTimeLapseDataPk?: number;
    opCollectionBatchNumber?: string;
}