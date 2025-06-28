import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtToolClassRequestDTO extends BaseRequestDTO {
    toolClass?: string;
    toolClassDesc?: string;
    status?: string;
}