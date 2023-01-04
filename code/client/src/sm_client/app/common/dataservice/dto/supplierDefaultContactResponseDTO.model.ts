import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierContactDTO } from '../dto/supplierContactDTO.model';
export interface SupplierDefaultContactResponseDTO extends BaseDTO {
    contactList?: SupplierContactDTO[];
}