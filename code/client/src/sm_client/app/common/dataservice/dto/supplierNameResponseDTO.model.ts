import { BaseDTO } from "./baseDTO.model";

export interface SupplierNameResponseDTO extends BaseDTO {
    SupplierName?: string;
    supplierName?: string;
    businessUnit?: string;
    siteCodeList?: string[];
}