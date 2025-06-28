import { DomainBase } from '../domain/domainBase.model';
export interface SrVendorRateQic extends DomainBase {
    supplierNumber?: string;
    siteCode?: string;
    qicCode?: string;
    qicWeight?: number;
    qicRank?: number;
    businessUnit?: string;
    srCategory?: string;
    ratingMonth?: number;
    ratingYear?: number;
}