
export interface ImMaterialAllocation {
    imMaterialAllocationPk?: number;
    workOrder?: string;
    inventoryItemNumber?: string;
    allocationStatus?: string;
    whoModified?: string;
    dateModified?: Date;
    businessUnit?: string;
    elementId?: number;
    isCured?: string;
    cureLoginId?: string;
    dateCured?: string;
    ovenAutoclave?: string;
    coolerExpirationDate?: Date;
    remainingCoolerMinutes?: number;
    suppressMatAllocToHost?: string;
    lifeLimitExpDate?: Date;
    snLowerLevelPk?: number;
    matHandlingExpLifeDate?: string;
    remHandlingLifeMinCure?: number;
    transactionSn?: number;
    partNumber?: string;
    remRoomMinAtCure?: number;
    shelfLifeWipExpirationDate?: string;
    shelfLifeExpirationDate?: string;
    commentMtsn?: number;
    attachmentGrp?: number;
    issuedQuantity?: number;
    location?: string;
    project?: string;
    warehouse?: string;
    stockRoomLocation?: string;
    locationCode?: string;
    llCustCode?: string;
    transactionType?: string;

}