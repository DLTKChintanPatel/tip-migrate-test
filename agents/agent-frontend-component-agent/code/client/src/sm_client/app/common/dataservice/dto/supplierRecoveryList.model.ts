import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierRecoveryDetails } from '../dto/supplierRecoveryDetails.model';
export interface SupplierRecoveryList extends BaseDTO {
    supplierRecovery?: SupplierRecoveryDetails[];
}