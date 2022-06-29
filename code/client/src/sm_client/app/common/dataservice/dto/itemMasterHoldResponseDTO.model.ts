import { GItemMasterHold } from "../domain/gItemMasterHold.model";
import { BaseDTO } from "./baseDTO.model";

export interface ItemMasterHoldResponseDTO extends BaseDTO {
    gItemMasterHold?: GItemMasterHold;
    isOnHold?: boolean;
}