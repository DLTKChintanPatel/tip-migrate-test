import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface CustomerTypeListRequestDTO extends BaseRequestDTO {
    customerType?: string;
    customerTypeDesc?: string;
}   