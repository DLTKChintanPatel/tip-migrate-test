import { DomainBase } from './domainBase.model';
export interface SrVendorRateActivity extends DomainBase {
    ratingType?: string;
    vnumber?: string;
    siteCode?: string;
    partNumber?: string;
    commRef?: string;
    ryr?: number;
    rmnt?: number;
    businessUnit?: string;
    riActivity?: string;
    riQualityActivity?: string;
    poActivity?: string;
    ncActivity?: string;
    rateFk?: number;
}