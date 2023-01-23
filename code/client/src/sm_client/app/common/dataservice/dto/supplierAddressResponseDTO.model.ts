import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierAddressDTO } from '../dto/supplierAddressDTO.model';
export interface SupplierAddressResponseDTO extends BaseDTO {
    supplierAddressList?: SupplierAddressDTO[];
}