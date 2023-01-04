import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface SupplierStatusCodeUpdateRequestDTO extends BaseRequestDTO {
    loginId?: string;
    statusCode?: string;
    supplierStatus?: string;
    statusDesc?: string;
    appliesToSupplier?: string;
    appliesToPart?: string;
    appliesToCommodity?: string;
    pnAslStatus?: string;
    isCodeDeleting?: boolean;
    isDescriptionUpdating?: boolean;
    isAppliesToSupplierUpdating?: boolean;
    isAppliesToPartUpdating?: boolean;
    isAppliesToCommodityUpdating?: boolean;
    isPnAslStatusUpdating?: boolean;
    allowQueryLbuCodeMaint?: string;
    reactivating?: boolean;
}