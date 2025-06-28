import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgSnTransactions extends StgMasterBase {
    stgSnTransactionsId?: number;
    warehouse?: string;
    partNumber?: string;
    partDesc?: string;
    partDesc2?: string;
    unitOfMeasure?: string;
    partRevision?: string;
    subinventory?: string;
    locatorId?: number;
    locationDescription?: string;
    row?: string;
    rack?: string;
    bin?: string;
    projectId?: number;
    taskId?: number;
    delimiter?: string;
    locator?: string;
    serialnum?: string;
    lotNumber?: string;
    transactionQuantity?: number;
    planningGroup?: string;
}