import { BaseSupplierRequestDTO } from '../dto/baseSupplierRequestDTO.model';
export interface SrCategoryRequestDTO extends BaseSupplierRequestDTO {
    supplierCategory?: string;
}