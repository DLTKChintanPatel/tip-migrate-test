import { DomainBase } from '../domain/domainBase.model';
export interface FmePwadmin extends DomainBase {
    fmePwadminPk?: number;
    securityGroup?: string;
    businessUnit?: string;
    modSpecificMotd?: string;
    allowDocumentCreation?: string;
    allowCaDocumentCreation?: string;
}