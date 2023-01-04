import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ChEventLocation} from "../domain/chEventLocation.model";

export interface EventLocationUpdateRequestDTO extends BaseRequestDTO {
    eventLocation?: ChEventLocation;
    isNew?: boolean;
    isReactivating?: boolean;
}