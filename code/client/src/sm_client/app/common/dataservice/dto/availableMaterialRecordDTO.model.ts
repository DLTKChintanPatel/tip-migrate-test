
export interface AvailableMaterialRecordDTO {
    gSnTransactionPk?: number;
    gProjectTaskPk?: number;
    gWorkOrdersPk?: number;
    wareHouse?: string;
    partNumber?: string;
    partDesc?: string;
    stockRoom?: string;
    row?: string;
    rack?: string;
    bin?: string;
    lotNumber?: string;
    serialNumber?: string;
    planningGroup?: string;
    transactionQty?: number;
    task?: string;
    project?: string;
    expiration?: string;
}