import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SupplierNameRequestDTO extends BaseRequestDTO {
    supplier?: string;
}