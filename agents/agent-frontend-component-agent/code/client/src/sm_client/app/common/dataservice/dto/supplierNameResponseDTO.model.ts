import { BaseDTO } from "./baseDTO.model";

export interface SupplierNameResponseDTO extends BaseDTO {
    supplierName?: string;
    businessUnit?: string;
    siteCodeList?: string[];
}