import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface RiRecordLocationUpdateRequestDTO extends BaseRequestDTO {
    risn?: number;
    location?: string;
    warehouse?: string;
}