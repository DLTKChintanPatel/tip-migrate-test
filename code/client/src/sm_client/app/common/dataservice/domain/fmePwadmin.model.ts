import { DomainBase } from '../domain/domainBase.model';
export interface FmePwadmin extends DomainBase {
    fmePwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    allowDocumentCreation?: string;
    allowCaDocumentCreation?: string;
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
    alwOverrideCaReq?: string;
}