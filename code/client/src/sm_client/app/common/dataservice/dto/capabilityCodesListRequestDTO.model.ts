import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface CapabilityCodesListRequestDTO extends BaseRequestDTO {
    statusCode?: string;
    statusDesc?: string;
}