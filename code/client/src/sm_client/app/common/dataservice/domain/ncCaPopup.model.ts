import { DomainBase } from '../domain/domainBase.model';
export interface NcCaPopup extends DomainBase {
    businessUnit?: string;
    ncCaPopupPk?: number;
    ncLetter?: string;
    ncsn?: number;
    ncLetterOrd?: number;
    mfgPurchDate?: string;
    RStatus?: string;
    caReq?: string;
    caStatus?: string;
    caNumber?: string;
    effectivity?: string;
    mfgPurch?: string;
    qaSupvr?: string;
    qaSupvrhDate?: string;
    respDept?: string;
    respForImpl?: string;
    wcCode?: string;
}