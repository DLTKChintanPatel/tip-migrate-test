import { BaseDTO } from '../dto/baseDTO.model';
import { SupplierListResultDTO } from '../dto/supplierListResultDTO.model';
export interface SupplierListResponseDTO extends BaseDTO {
    supplierListResponseDTO?: SupplierListResultDTO[];
    businessUnit?: string;
    activateSupplierBySiteCode?: string;
    totalCount?: number;
}