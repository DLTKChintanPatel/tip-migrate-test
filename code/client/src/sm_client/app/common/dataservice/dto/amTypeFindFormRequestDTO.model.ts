import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AmTypeFindFormRequestDTO extends BaseRequestDTO {
    auditTypeCode?: string;
    typeDesc?: string;
}