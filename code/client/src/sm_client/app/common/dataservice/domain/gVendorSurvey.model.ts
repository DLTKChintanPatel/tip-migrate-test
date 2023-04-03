import { DomainBase } from '../domain/domainBase.model';
export interface GVendorSurvey extends DomainBase {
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
}