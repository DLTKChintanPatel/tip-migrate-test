import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgWoPickList extends StgMasterBase {
    woPickListId?: number;
    workOrder?: string;
    picklistSeqNo?: number;
    component?: string;
    componentDesc?: string;
    componentRev?: string;
    warehouse?: string;
    operation?: string;
    floorStockCode?: string;
    stockLocation?: string;
    qtyRequired?: number;
    qtyIssued?: number;
    batchLotCode?: string;
    dateCode?: string;
    receiverNumber?: string;
    serialNumber?: string;
    heatCode?: string;
    lowerWorkOrder?: string;
    llComponentBomConfigId?: string;
    locatorId?: string;
    projectId?: number;
    taskId?: number;
    planningGroup?: string;
    transactionId?: number;
}