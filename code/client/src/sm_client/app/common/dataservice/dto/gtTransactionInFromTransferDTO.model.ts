
export interface GtTransactionInFromTransferDTO {
    gtMasterPk?: number;
    toolNum?: string;
    testStationNum?: string;
    toolNumDesc?: string;
    partNumber?: string;
    partRevision?: string;
    calDueDate?: Date;
    unitOfMeasure?: string;
    gtStatusCode?: string;
    skillLevel?: string;
    recalcCalDue?: string;
    statusCodeDate?: Date;
    recalcCalStatusDate?: Date;
    businessUnit?: string;
    location?: string;
    gtTransUsePk?: number;
    outToolType?: string;
    outStockRoom?: string;
    outLocation?: string;
    outQty?: number;
    inToolType?: string;
    inStockRoom?: string;
    inLocation?: string;
    inQty?: number;
    outEmployee?: string;
    outDate?: Date;
    outMtsn?: number;
    outEmployeeFirstName?: string;
    outEmployeeLastName?: string;
    outEmployeeDepartment?: string;
    outEmployeeWorkShift?: string;
    partDesc?: string;
    intervalCount?: number;
    commentInText?: string;
}