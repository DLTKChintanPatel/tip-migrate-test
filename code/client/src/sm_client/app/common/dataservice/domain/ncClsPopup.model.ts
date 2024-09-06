import { DomainBase } from '../domain/domainBase.model';
export interface NcClsPopup extends DomainBase {
    ncClsPopupPk?: number;
    ncsn?: number;
    ncLetter?: string;
    ncLetterOrd?: string;
    businessUnit?: string;
    lineNumber?: string;
    closeComments?: string;
    closeOut?: string;
    engRelease?: string;
    insp?: string;
    inspDate?: string;
    licDate?: string;
    lineItemCmplt?: string;
    mfg?: string;
    mfgDate?: string;
    partsByMrb?: string;
    pbmDate?: string;
    physicalQty?: number;
    qty?: string;
    rStatus?: string;
    reloadTables?: string;
    resubRevReq?: string;
    serialized?: string;
}