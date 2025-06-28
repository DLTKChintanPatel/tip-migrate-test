import { BaseSupplierRequestDTO } from '../dto/baseSupplierRequestDTO.model';
import { SupplierPartCertificationDTO } from '../dto/supplierPartCertificationDTO.model';
export interface SupplierPartCertificationListDTO extends BaseSupplierRequestDTO {
    partCertifications?: SupplierPartCertificationDTO[];
    useInSkipLot?: string;
    skipLotUseSupplier?: string;
    skipFrequency?: number;
    qualLotsReq?: number;
    overrideDays?: number;
}