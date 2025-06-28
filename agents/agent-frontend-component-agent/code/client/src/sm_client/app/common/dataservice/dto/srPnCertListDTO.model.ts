import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierPartCertificationDTO } from '../dto/supplierPartCertificationDTO.model';
export interface SrPnCertListDTO extends BaseDTO {
    pnCertifications?: SupplierPartCertificationDTO[];
    refreshGrid?: boolean;
}