
export interface VendorSurveyCreateOrUpdateRequestDTO {
    loginId?: string;
    isSmCreating?: string;
    isSmUpdating?: string;
    isCommentsRevised?: string;
    gvendorSurveyPk?: number;
    supplier?: string;
    siteCode?: string;
    businessUnit?: string;
    surveyLast?: string;
    surveyNext?: string;
    surveyType?: string;
    surveyReq?: string;
    surveyBy?: string;
    sfollowDue?: string;
    sfollowDone?: string;
    appClass?: string;
    certificationFlag?: string;
    amsn?: number;
    pcntMaxWeighted?: number;
    pcntPassed?: number;
    surveyMtsn?: number;
    attachmentGrp?: number;
    skipLotUseSupplier?: string;
    comments?: string;
    manageSupplierBySiteCode?: boolean;
    defaultBusinessUnitSiteCode?: string;
    srCategory?: string;
    acceptWarning?: boolean;
}
