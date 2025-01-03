import { DomainBase } from './domainBase.model';
export interface NcWorkCenterPopup extends DomainBase {
    ncWorkCenterRespPopupPk?: number;
    ncsn?: number;
    ncLetter?: string;
    ncLetterOrd?: number;
    workCenterResp?: string;
    businessUnit?: string;
}
