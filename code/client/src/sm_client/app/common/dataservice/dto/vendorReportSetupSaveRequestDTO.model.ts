
export interface VendorReportSetupSaveRequestDTO {
    isSmCreating?: string;
    isSmUpdating?: string;
    isCommentsRevised?: string;
    comments?: string;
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
    alertRatingPercnt?: number;
    alertUseRate?: string;
}