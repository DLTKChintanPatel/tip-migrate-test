import { BaseDTO } from './baseDTO.model';
import { SpRatingResult } from '../domain/spRatingResult.model';
import { SupplierRIDelivery } from '../domain/supplierRIDelivery.model';
import { SupplierRIQuality } from '../domain/supplierRIQuality.model';
import { SupplierPODelivery } from '../domain/supplierPODelivery.model';
import { SupplierCaTransaction } from '../domain/supplierCaTransaction.model';
import { SupplierNCLineRecords } from '../domain/supplierNCLineRecords.model';
import { SrVendorRateQic } from '../domain/srVendorRateQic.model';
export interface SupplierPerformanceResponseDTO extends BaseDTO {
    spRatingResult?: SpRatingResult;
    riDeliveries?: SupplierRIDelivery[];
    riQualities?: SupplierRIQuality[];
    poDeliveries?: SupplierPODelivery[];
    caTransactions?: SupplierCaTransaction[];
    ncLineRecords?: SupplierNCLineRecords[];
    supplierQualitativeRecords?: SrVendorRateQic[];
}