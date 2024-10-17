import { DomainBase } from '../domain/domainBase.model';

export interface NcPopup extends DomainBase {
    ncPopupPk?: number;
    ncsn?: number;
    ncLetter?: string;
    phaseNmbr?: string;
    mfgOper?: string;
    inspOper?: string;
    history?: string;
    rFactor?: string;
    bPNmbr?: string;
    bPRev?: string;
    bpShtNmbr?: string;
    bPZone?: string;
    sta?: string;
    wL?: string;
    bL?: string;
    chd?: string;
    surf?: string;
    inspComp?: string;
    costPlus?: string;
    partTime?: string;
    serialNmbr?: string;
    unitNmbr?: string;
    rStatus?: string;
    expire?: string;
    refDoc?: string;
    custom1?: string;
    custom2?: string;
    custom3?: string;
    workCenter?: string;
    mfgOperDate?: Date;
    ncLetterOrd?: string;
    businessUnit?: string;
}
    