import { DomainBase } from '../domain/domainBase.model';
export interface NcPdPopup extends DomainBase {
    businessUnit?: string;
    buyersAuth?: string;
    buyersDate?: string;
    buyersMemo?: string;
    charge?: string;
    contact?: string;
    creditPo?: string;
    disposition1?: string;
    disposition2?: string;
    itemQty?: string;
    lineNumber?: number;
    location?: string;
    ncLetter?: string;
    ncLetterOrd?: number;
    ncPdPopupPk?: number;
    ncsn?: number;
    RStatus?: string;
    returnNumber?: string;
    suplrAddress1?: string;
    suplrAddress2?: string;
    suplrAddress3?: string;
    suplrAddress4?: string;
}