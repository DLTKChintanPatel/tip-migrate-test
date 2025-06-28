import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierRatingDTO } from '../dto/supplierRatingDTO.model';
export interface SupplierRatingListDTO extends BaseDTO {
    supplierRatingList?: SupplierRatingDTO[];
}