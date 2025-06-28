import { BaseDTO } from './baseDTO.model';

export interface AssetInventoryRequestDTO extends BaseDTO {
    gtInventoryPk?: number;
    itemNumber?: string;
    stockRoom?: string;
    gtype?: string;
    location?: string;
    reorder?: number;
    qtyOnHand?: number;
    lastActivity?: Date;
    reorderQty?: number;
    RStatus?: string;
    unitOfMeasure?: string;
    commentsMtsn?: number;
    businessUnit?: string;
    dateModified?: Date;
    whoModified?: string;
    attachmentGrp?: number;
    cost?: number;
    extendedCost?: number;
    toolOptions?: string;
    outEmployee?: string;
    supplier?: string;
    siteCode?: string;
    stockRoomLocation?: string;
    dateOfInventory?: string;
    dateOfInventoryTo?: string;
    itemNumbers?: string [];
}