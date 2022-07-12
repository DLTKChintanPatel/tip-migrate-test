import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtInventoryTransListRequestDTO extends BaseRequestDTO {
    itemNumber?: string;
    transQty?: number;
    transDate?: string;
    transBy?: string;
    workOrder?: string;
    transStatus?: string;
    unitOfMeasure?: string;
    cost?: number;
    extendedCost?: number;
}