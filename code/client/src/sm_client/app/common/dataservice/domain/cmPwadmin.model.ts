import { DomainBase } from '../domain/domainBase.model';
export interface CmPwadmin extends DomainBase {
    cmPwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    allowDocumentCreation?: string;
    allowCaDocumentCreation?: string;
    allowApprGroupAdd?: string;
    apprOverride?: string;
    alwReassign?: string;
    alwReverseRevisionOther?: string;
    alwReverseRevisionClose?: string;
    allowProcNew?: string;
    allowProcWp?: string;
    allowProcWcl?: string;
    allowSubscribeOwnLogin?: string;
    allowSubscribeAllLogin?: string;
}