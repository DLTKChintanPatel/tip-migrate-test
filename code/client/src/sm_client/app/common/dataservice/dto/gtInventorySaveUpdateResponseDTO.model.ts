import { BaseDTO } from "./baseDTO.model";
import { GtInventory } from "../domain/gtInventory.model";

export interface GtInventorySaveUpdateResponseDTO extends BaseDTO {
    consumableInventory?: GtInventory;
}