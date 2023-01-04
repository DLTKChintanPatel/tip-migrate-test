export class GRepairOrders {
    grepairOrdersPk?: number;
    repairNumber?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    problemDescription?: string;
    customerNumber?: string;
    serviceRequestNumber?: string;
    requestType?: string;
    dateCreated?: Date;
    dateClosed?: Date;
    resolveByDate?: Date;
    promiseDate?: Date;
    unitOfMeasure?: string;
    quantity?: number;
    qtyReceived?: number;
    qtyShipped?: number;
    qtyInWip?: number;
    dateModified?: Date;
    whoModified?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: Date;
    RStatus?: string;
    businessUnit?: string;
}