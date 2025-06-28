
export interface SmReportSetupHistory {
    gvendorReportSetupHistPk?: number;
    supplierRevision?: number;
    gvendorReportSetupPk?: number;
    supplier?: string;
    siteCode?: string;
    businessUnit?: string;
    rstatus?: string;
    vqualFirst?: string;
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
    alertUseRate?: string;
    alertRatingPercnt?: number;
}