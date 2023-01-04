import { DomainBase } from '../domain/domainBase.model';
export interface DmPwadmin extends DomainBase {
    dmPwadminPk?: number;
    securityGroup?: string;
    alwReassign?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    allowDocumentCreation?: string;
    allowChkinChkout?: string;
    allowUndochkout?: string;
    allowMarkObs?: string;
    apprOverride?: string;
    alwApprGroupAdd?: string;
    alwRvrsRvsOther?: string;
    alwRvrsRvsCls?: string;
    alwClearIfRvrs?: string;
    allowReassignEmailCc?: string;
    allowSubscribeOwnLogin?: string;
    allowSubscribeAllLogin?: string;
    alwEditWoRev?: string;
    alwProcessRptPrint?: string;
    alwObsoleteDocPrint?: string;
    alwSupersededDocPrint?: string;
}