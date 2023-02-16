
export interface OutboundRecordCreationNonTcmDTO {
    subinventory?: string;
    unitOfMeasure?: string;
    partRevision?: string;
    warehouse?: string;
    partNumber?: string;
    businessUnit?: string;
    projectId?: number;
    taskId?: number;
    locatorId?: string;
    lotNumber?: string;
    serialnum?: string;
    transactionQuantity?: number;
    expirationDate?: Date;
    hostOrganization?: string;
    invAbbr?: string;
}