import { GtConsumables } from "../domain/gtConsumables.model";
import { BaseDTO } from "./baseDTO.model";

export interface GtConsumablesSaveUpdateResponseDTO extends BaseDTO {
    consumableItem?: GtConsumables;
}