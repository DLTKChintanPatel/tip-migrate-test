import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindSupplierRequestDTO extends BaseRequestDTO {
    supplier?: string;
    siteCode?: string;
    supplierName?: string;
    supplierName2?: string;
    srCategory?: string;
    city?: string;
    state?: string;
    purchasingContact?: string;
    qualityContact?: string;
    supplierType?: string;
    dateLastSurvayedFrom?: string;
    dateLastSurvayedTo?: string;
    certified?: string;
    mrpStatus?: string;
    mfgOnly?: string;
    parentSupplierId?: string;
    subtierType?: string;
    useReqBuOnly?: boolean;
    calibrationSupplier?: string;
    suppressEscalationEmail?: string;
}