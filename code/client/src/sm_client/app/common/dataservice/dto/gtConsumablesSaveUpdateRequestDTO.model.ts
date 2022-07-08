import { GtConsumables } from "../domain/gtConsumables.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtConsumablesSaveUpdateRequestDTO extends BaseRequestDTO {
    consumableItem?: GtConsumables;
    commentsUpdated?: boolean;
    comments?: string;
}