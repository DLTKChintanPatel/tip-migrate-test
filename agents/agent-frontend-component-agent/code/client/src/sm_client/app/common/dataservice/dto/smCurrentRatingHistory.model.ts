
export interface SmCurrentRatingHistory {
    srVendorRateHistPk?: number;
    supplierRevision?: number;
    srVendorRatePk?: number;
    businessUnit?: string;
    supplier?: string;
    siteCode?: string;
    ratingMonth?: number;
    ratingYear?: number;
    rstatus?: string;
    quality3Month?: number;
    quality6Month?: number;
    quality12Month?: number;
    delivery3Month?: number;
    delivery6Month?: number;
    delivery12Month?: number;
    overall3Month?: number;
    overall6Month?: number;
    overall12Month?: number;
    riActivity?: string;
    riQualityActivity?: string;
    poActivity?: string;
    ncActivity?: string;
    vnumberGoal?: number;
}