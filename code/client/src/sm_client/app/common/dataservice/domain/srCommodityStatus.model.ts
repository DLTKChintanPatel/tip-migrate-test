import { DomainBase } from '../domain/domainBase.model';
export interface SrCommodityStatus extends DomainBase {
    srCommodityStatusPk?: number;
    supplierNumber?: string;
    commRefNum?: string;
    supplierStatus?: string;
    siteCode?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
}