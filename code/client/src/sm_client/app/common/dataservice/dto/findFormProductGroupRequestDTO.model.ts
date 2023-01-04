import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormProductGroupRequestDTO extends BaseRequestDTO {
    productGroup?: string;
    description?: string;
}