import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtTypeGetRequestDTO extends BaseRequestDTO {
    gtType?: string;
    businessUnit?: string;
}