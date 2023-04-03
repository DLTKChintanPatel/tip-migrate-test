import { BaseSupplierRequestDTO } from '../dto/baseSupplierRequestDTO.model';
import { SupplierStatusDTO } from '../dto/supplierStatusDTO.model';
export interface SupplierStatusUpdateRequestDTO extends BaseSupplierRequestDTO {
    supplierStatus?: SupplierStatusDTO;
}