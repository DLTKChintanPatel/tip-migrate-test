import { BaseSupplierHistoryRequestDTO } from '../dto/baseSupplierHistoryRequestDTO.model';
export interface BaseSupplierChildHistoryRequestDTO extends BaseSupplierHistoryRequestDTO {
    siteCode?: string;
    activateSupplierBySiteCode?: boolean;
    supplierRevision?: number;
}