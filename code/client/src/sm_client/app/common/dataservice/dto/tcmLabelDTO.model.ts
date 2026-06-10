import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface TcmLabelDTO extends BaseRequestDTO {
    inventoryItemNumber?: string;
    description?: string;
    supplier?: string;
    supplierName?: string;
    siteCode?: string;
    partNumber?: string;
    dateOfInventory?: string;
    supplierLotCode?: string;
    container?: string;
    materialExpirationDate?: string;
    remainingRoomMinutes?: string;
    workOrder?: string;
    poNumber?: string;
    poLineNumber?: string;
    receiverNumber?: string;
    dateOfReceiptCompletion?: string;
    storageLocation?: string;
    requalificationLimit?: string;
    requalificationPerformed?: string;
    storageLifeExpirationDate?: string;
    remainingHandlingLifeMinutes?: string;
    remainingContainerQty?: string;
    handlingLifeMinutes?: string;
    shelfLifeCalcDateType?: string;
    shelfLifeCalcDateTypeDisplayValue?: string;
    statusType?: string;
}