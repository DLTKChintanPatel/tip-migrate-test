import {BaseDTO} from "./baseDTO.model";
import {ChEventLocation} from "../domain/chEventLocation.model";

export interface EventLocationListResponseDTO extends BaseDTO {
    eventLocationList?: ChEventLocation [];
}