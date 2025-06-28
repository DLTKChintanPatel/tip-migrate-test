import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierMonthlyResult } from '../domain/supplierMonthlyResult.model';
import { SupplierRating } from '../domain/supplierRating.model';
export interface SupplierMonthlyResultResponseDTO extends BaseDTO {
    monthlyResultList?: SupplierMonthlyResult[];
    monthlyResultBySupplier?: SupplierRating[];
    monthlyResultByPart?: SupplierRating[];
    monthlyResultByCommodity?: SupplierRating[];
}