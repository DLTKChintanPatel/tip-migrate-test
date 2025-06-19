import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SupplierMonthlyResultRequestDTO extends BaseRequestDTO {
    supplier?: string[];
    siteCode?: string;
    supplierName?: string;
    supplierType?: string;
    supplierCategory?: string;
    city?: string;
    state?: string;
    printGroup?: string;
    ratingMonth?: string;
    ratingYear?: string;
    riActivity?: string;
    riQualityActivity?: string;
    parentSupplierId?: string;
    surveyApprovalClass?: string;
    orderBy?: string;
}