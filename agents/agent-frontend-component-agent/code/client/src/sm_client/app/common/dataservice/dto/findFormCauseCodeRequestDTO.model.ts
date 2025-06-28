import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormCauseCodeRequestDTO extends BaseRequestDTO {
    causeCode?: string;
    causeLongDesc?: string;
    moduleType?: string;
}