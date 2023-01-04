import {BaseDTO} from "./baseDTO.model";
import {GAltItem} from "../domain/gAltItem.model";

export interface FindFormAltItemResponseDTO extends BaseDTO {
    altItemList?: GAltItem [];
}