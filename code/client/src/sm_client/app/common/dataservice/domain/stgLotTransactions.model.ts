import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgLotTransactions extends StgMasterBase {
    stgLotTransactionsId?: number;
    warehouse?: string;
    partNumber?: string;
    partDesc?: string;
    partDesc2?: string;
    unitOfMeasure?: string;
    partRevision?: string;
    locatorId?: number;
    locationDescription?: string;
    row?: string;
    rack?: string;
    bin?: string;
    projectId?: number;
    taskId?: number;
    delimiter?: string;
    locator?: string;
    lotNumber?: string;
    expirationDate?: Date;
    planningGroup?: string;
    transactionQuantity?: number;
    subinventory?: string;
}