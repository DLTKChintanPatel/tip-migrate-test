import { DomainBase } from '../domain/domainBase.model';
export interface RskPwadmin extends DomainBase {
    rskPwadminPk?: number;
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
    alwReassignEmailCc?: string;
    allowCaDocumentCreation?: string;
    alwOverrideCaReq?: string;
}