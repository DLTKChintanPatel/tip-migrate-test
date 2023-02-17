
export interface GtTransactionInFromCustomerDTO {
    toolNum?: string;
    testStationNum?: string;
    toolNumDesc?: string;
    partNumber?: string;
    partDesc?: string;
    partRevision?: string;
    transOutDisplayMessage?: string;
    gtStatusCode?: string;
    statusCodeDate?: Date;
    recalcCalStatusDate?: Date;
    customerName?: string;
    inStockRoom?: string;
    storedUid?: string;
    concatenatedUid?: string;
    customerNumber?: string;
    owningContract?: string;
    programCode?: string;
    receivingDocument?: string;
    contractAuthDoc?: string;
    location?: string;
    contractAuthDate?: Date;
    contractPostDate?: Date;
    calDueDate?: Date;
    gtMasterPk?: number;
    stockRoom?: string;
    gtype?: string;
    frequency?: number;
    frequencyType?: string;
    gtCustTransPk?: number;
    businessUnit?: string;
    intervalCount?: number;
    commentInText?: string;
    outMtsn?: number;
    inDate?: Date;
}