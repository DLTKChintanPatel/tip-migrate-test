import { DomainBase } from '../domain/domainBase.model';
export interface ChPwadmin extends DomainBase {
    chPwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    alwReassign?: string;
    alwRvrsRvsOther?: string;
    alwRvrsRvsCls?: string;
    alwApprGroupAdd?: string;
    apprOverride?: string;
    allowProcWc?: string;
    allowProcWe?: string;
    allowProcWca?: string;
    allowProcWcl?: string;
    alwClearIfRvrs?: string;
    allowSubscribeOwnLogin?: string;
    allowSubscribeAllLogin?: string;
    allowDocumentCreation?: string;
    allowReassignEmailCc?: string;
    allowFracasReporting?: string;
    allowEarlyEditWclComments?: string;
    alwEditWoRev?: string;
}