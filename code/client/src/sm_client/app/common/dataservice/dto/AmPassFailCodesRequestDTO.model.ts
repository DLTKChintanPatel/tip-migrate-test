import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AmPassFailCodesRequestDTO extends BaseRequestDTO {
    pfCode?: string;
    pfCodeDesc?: string;
    pfCodeStatus?: string;
}