import {BaseDTO} from "./baseDTO.model";
import {GtConsumables} from "../domain/gtConsumables.model";

export interface GtConsumablesListResponseDTO extends BaseDTO {
    consumableItemList?: GtConsumables[];
}