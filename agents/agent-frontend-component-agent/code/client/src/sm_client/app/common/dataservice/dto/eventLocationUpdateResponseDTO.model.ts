import {BaseDTO} from "./baseDTO.model";
import {ChEventLocation} from "../domain/chEventLocation.model";

export interface EventLocationUpdateResponseDTO extends BaseDTO {
    eventLocation?: ChEventLocation;
}