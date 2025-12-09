
export interface TcmInventoryMassUpdateRespObj {
    inventoryItemNumber?: string;
    inventoryStatus?: string;
    commentMtsn?: number;
    attachmentGrp?: number;
    revisedBy?: string;
    dateRevised?: string;
    revision?: number;
    tcmInventoryPk?: number;
    shelfLifeExpirationDate?: string;
    shelfLifeWipExpirationDate?: string;
    remainingRoomMinutes?: number;
    requalificationPerformed?: number;
    preReleaseNumber?: string;
    remainingContainerQty?: number;
    storageLifeExpirationDate?: string;
    remainingHandlingLifeMinutes?: number;
	dateOfInvManRecShi: string | Date;
   	shelfLifeCalcDateType: string;
    lifeLimitExpDate?: string;
    handlingLifeMinutes?: number;
    mechanicalLifeMinutes?: number;
    stagingLifeMinutes?: number;
    accumulatedTime?: number;
}