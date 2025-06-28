
export interface GSnTransactions {
    gSnTransactionsPk?: number;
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
    serialnum?: string;
    lotNumber?: string;
    transactionQuantity?: number;
    planningGroup?: string;
    rStatus?: string;
    hostLastImportDate?: Date;
    hostMrpType?: string;
    invAbbr?: string;
    rawInv?: string;
    subInv?: string;
    comStockInv?: string;
    commonStockFl?: string;
    mrpOp?: string;
}