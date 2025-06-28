import { GtInventoryTrans } from "../domain/gtInventoryTrans.model";
import { BaseDTO } from "./baseDTO.model";

export interface GtInventoryTransListResponseDTO extends BaseDTO {
    viewConsumableTransactionsList?: GtInventoryTrans[];
}