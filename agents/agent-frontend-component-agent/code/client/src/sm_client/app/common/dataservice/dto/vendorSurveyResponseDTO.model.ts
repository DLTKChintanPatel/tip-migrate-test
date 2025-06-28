import { BaseDTO } from '../dto/baseDTO.model';
export interface VendorSurveyResponseDTO extends BaseDTO {
    gvendorSurveyPk?: number;
    supplier?: string;
    siteCode?: string;
    businessUnit?: string;
    surveyLast?: string;
    surveyNext?: string;
    sfollowDue?: string;
    sfollowDone?: string;
    surveyType?: string;
    surveyReq?: string;
    surveyBy?: string;
    appClass?: string;
    certificationFlag?: string;
    amsn?: number;
    pcntMaxWeighted?: number;
    pcntPassed?: number;
    surveyMtsn?: number;
    attachmentGrp?: number;
    skipLotUseSupplier?: string;
}