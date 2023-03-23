import { BaseDTO } from '../dto/baseDTO.model';
export interface AssociatedInventoryRecordDTO extends BaseDTO {
    inventoryItemNumber?: string;
    partNumber?: string;
    lotCode?: string;
    container?: string;
    dateOfInventory?: string;
    receivedBy?: string;
    supplier?: string;
    siteCode?: string;
    poNumber?: string;
    poLine?: number;
    shelfLifeExpirationDate?: string;
    businessUnit?: string;
    receiverNum?: string;
    receiverShelfLife?: string;
    tcmInventoryPk?: number;
}