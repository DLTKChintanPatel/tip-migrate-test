import {BaseDTO} from "./baseDTO.model";

export interface TCMInventoryListFindFormRecordDTO extends BaseDTO {
    inventoryItemNumber?: string;
    lotCode?: string;
    container?: string;
    toolNum?: string;
    inventoryStatus?: string;
    poNumber?: string;
    dateOfInventory?: string;
    workOrder?: string;
    receiverNumber?: string;
    partNumber?: string;
    shelfLifeExpirationDate?: string;
    shelfLifeWipExpirationDate?: string;
    remainingRoomMinutes?: string;
    remainingContainerQty?: number;
    status?: string;
}