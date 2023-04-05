import { DomainBase } from '../domain/domainBase.model';
export interface GVendorReportSetup extends DomainBase {
    gvendorReportSetupPk?: number;
    supplier?: string;
    siteCode?: string;
    businessUnit?: string;
    rstatus?: string;
    vqualLast?: string;
    vqualEmail?: string;
    dlvrPrfmTrgt?: number;
    qltyPrfmTrgt?: number;
    letterGroup?: string;
    destByPrinter?: string;
    destByEmail?: string;
    destByFax?: string;
    useAlertRating?: string;
    ratingAlertUser?: string;
    alertRatingPercnt?: number;
    alertUseRate?: string;
    vqualFirst?: string;
}