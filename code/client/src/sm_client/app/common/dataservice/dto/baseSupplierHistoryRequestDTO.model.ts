import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface BaseSupplierHistoryRequestDTO extends BaseRequestDTO {
    supplierNumber?: string;
}