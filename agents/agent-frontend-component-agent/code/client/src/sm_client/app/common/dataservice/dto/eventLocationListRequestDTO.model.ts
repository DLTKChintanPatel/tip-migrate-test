import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface EventLocationListRequestDTO extends BaseRequestDTO {
    eventLocation?: string;
    eventLocDesc?: string;
}