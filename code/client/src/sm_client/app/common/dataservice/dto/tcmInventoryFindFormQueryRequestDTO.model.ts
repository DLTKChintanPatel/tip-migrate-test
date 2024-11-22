import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface TCMInventoryFindFormQueryRequestDTO extends BaseRequestDTO {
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
    statusType?: string;
    useAllMbuCbu?: boolean;
}