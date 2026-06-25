
export interface GLotTransactions {
    gLotTransactionsPk?: number;
    hostOrganization?: string;
    businessUnit?: string;
    warehouse?: string;
    partNumber?: string;
    partDesc?: string;
    partDesc2?: string;
    unitOfMeasure?: string;
    partRevision?: string;
    subinventory?: string;
    locatorId?: string;
    locationDescription?: string;
    row?: string;
    rack?: string;
    bin?: string;
    projectId?: number;
    taskId?: number;
    delimiter?: string;
    locator?: string;
    lotNumber?: string;
    expirationDate?: string;
    planningGroup?: string;
    transactionQuantity?: number;
    rStatus?: string;
    hostLastImportDate?: string;
    hostMrpType?: string;
    invAbbr?: string;
    rawInv?: string;
    subInv?: string;
    comStockInv?: string;
    commonStockFl?: string;
    mrpOp?: string;
    serialnum?: string;
    sourceType?: 'LOT' | 'SN';
}