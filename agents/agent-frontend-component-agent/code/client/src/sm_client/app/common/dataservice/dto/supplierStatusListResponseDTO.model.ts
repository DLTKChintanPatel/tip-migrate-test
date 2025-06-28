import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierStatusDTO } from '../dto/supplierStatusDTO.model';
export interface SupplierStatusListResponseDTO extends BaseDTO {
    supplierStatusList?: SupplierStatusDTO[];
}