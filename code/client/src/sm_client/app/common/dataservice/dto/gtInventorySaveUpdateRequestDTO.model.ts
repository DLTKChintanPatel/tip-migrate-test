import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GtInventory } from "../domain/gtInventory.model";

export interface GtInventorySaveUpdateRequestDTO extends BaseRequestDTO {
    consumableInventory?: GtInventory;
    commentsUpdated?: boolean;
    comments?: string;
}