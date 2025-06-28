import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GtInventoryListRequestDTO extends BaseRequestDTO {
    itemNumber?: string;
    itemDesc?: string;
    location?: string;
    reorder?: number;
    qtyOnHand?: number;
    lastActivity?: Date;
    reorderQty?: number;
    unitOfMeasure?: string;
    cost?: number;
    extendedCost?: number;
    qtyOnHandGreaterThanZero?: boolean;
}