import {BaseDTO} from "./baseDTO.model";
import {RiPoLineItemDTO} from "../domain/riPoLineItemDTO.model";

export interface FindFormPoListResponseDTO extends BaseDTO {
    poLineItemList?: (RiPoLineItemDTO) [];
}