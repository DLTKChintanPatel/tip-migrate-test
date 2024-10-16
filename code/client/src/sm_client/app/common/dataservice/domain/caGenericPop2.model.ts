import { DomainBase } from "./domainBase.model";

export interface CaGenericPop2 extends DomainBase {
    caGenericPop2Pk?: number;
    casn?: number;
    caLetter?: string;
    refDocNbr?: string;
    dateFound?: string;
    dateRespCmplt?: string;
    dateFlwupCmplt?: string;
    pointOfContact?: string;
    flwupAuditor?: string;
    custContact?: string;
    chngDocNbr?: string;
    chrgNbr?: string;
    dateReqRelease?: string;
    dateMfgRelease?: string;
    startEffectivity?: string;
    dateEngApproval?: string;
    dateCustSubmit?: string;
    dateCustDisp?: string;
    dateDraftSubmit?: string;
    dateAdvRelease?: string;
    dateAttachment?: string;
    refDoc1?: string;
    chngDocStatus?: string;
    newRevision?: string;
    affectsIls?: string;
    dateChngDocCmplt?: string;
    refDoc2?: string;
    businessUnit?: string;
    changeDocStartDate?: string;
    plannedDateEngApproval?: string;
    caLetterOrd?: number;
}