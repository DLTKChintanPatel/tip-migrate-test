import { DomainBase } from "./domainBase.model";

export interface CaGenericPop2 extends DomainBase {
    caGenericPop2Pk?: number;
    casn?: number;
    caLetter?: string;
    refDocNbr?: string;
    dateFound?: Date;
    dateRespCmplt?: Date;
    dateFlwupCmplt?: Date;
    pointOfContact?: string;
    flwupAuditor?: string;
    custContact?: string;
    chngDocNbr?: string;
    chrgNbr?: string;
    dateReqRelease?: Date;
    dateMfgRelease?: Date;
    startEffectivity?: string;
    dateEngApproval?: Date;
    dateCustSubmit?: Date;
    dateCustDisp?: Date;
    dateDraftSubmit?: Date;
    dateAdvRelease?: Date;
    dateAttachment?: Date;
    refDoc1?: string;
    chngDocStatus?: string;
    newRevision?: string;
    affectsIls?: string;
    dateChngDocCmplt?: Date;
    refDoc2?: string;
    businessUnit?: string;
    changeDocStartDate?: Date;
    plannedDateEngApproval?: Date;
    caLetterOrd?: number;
}