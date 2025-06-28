
export interface MaterialAllocationDTO {
    imMaterialAllocationPk?: number;
    workOrder?: string;
    inventoryItemNumber?: string;
    allocationStatus?: string;
    whoModified?: string;
    dateModified?: Date;
    businessUnit?: string;
    coolerExpirationDate?: Date;
    remainingCoolerMinutes?: number;
    suppressMatAllocToHost?: string;
    remRoomMinAtCure?: number;
    inventoryStatus?: string;
    lotCode?: string;
    container?: string;
    shelfLifeExpirationDate?: string;
    remainingRoomMinutes?: number;
    shelfLifeWipExpirationDate?: string;
    lifeLimitExpDate?: Date;
    partNumber?: string;
    partDesc?: string;
    shelfLifeWarningDays?: number;
    preReleaseNumber?: string;
    status?: string;
    roomTemperatureExpirationDate?: string;
    preReleaseState?: string;
    showSelfLifeExpirationWarning?: boolean;
    selfLifeExpirationHours?: number;
    llQuantity?: number;
    issuedQuantity?: number;
    location?: string;
}