import { DomainBase } from '../domain/domainBase.model';
export interface ApqPwadmin extends DomainBase {
    apqPwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    allowDocumentCreation?: string;
    alwApprGroupAdd?: string;
    apprOverride?: string;
    alwReassign?: string;
    alwRvrsRvsOther?: string;
    alwRvrsRvsCls?: string;
    allowProcNew?: string;
    allowProcWp?: string;
    allowProcWcl?: string;
    allowSubscribeOwnLogin?: string;
    allowSubscribeAllLogin?: string;
    allowReassignEmailCc?: string;
    allowPerformTaskApproval?: string;
}