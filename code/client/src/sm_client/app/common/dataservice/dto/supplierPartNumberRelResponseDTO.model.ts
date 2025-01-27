import { BaseDTO } from "./baseDTO.model";
import { SupplierPartNumberRelDTO } from "./supplierPartNumberRelDTO.model";

export interface SupplierPartNumberRelResponseDTO extends BaseDTO {
    supplierPartNumberRelList?: SupplierPartNumberRelDTO[];
}