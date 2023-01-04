import {BaseDTO} from "./baseDTO.model";
import {GtInventory} from "../domain/gtInventory.model";

export interface GtInventoryListResponseDTO extends BaseDTO {
    consumableInventoryList?: GtInventory [];
}