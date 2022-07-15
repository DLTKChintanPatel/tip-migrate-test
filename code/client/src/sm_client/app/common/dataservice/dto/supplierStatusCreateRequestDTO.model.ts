import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface SupplierStatusCreateRequestDTO extends BaseRequestDTO {
    loginId?: string;
    statusCode?: string;
    statusDesc?: string;
    supplierStatus?: string;
    appliesToSupplier?: string;
    appliesToPart?: string;
    appliesToCommodity?: string;
    pnAslStatus?: string;
}