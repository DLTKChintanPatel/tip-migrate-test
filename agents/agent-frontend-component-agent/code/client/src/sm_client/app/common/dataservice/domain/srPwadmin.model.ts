import { DomainBase } from '../domain/domainBase.model';
export interface SrPwadmin extends DomainBase {
    srPwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    businessUnit?: string;
}