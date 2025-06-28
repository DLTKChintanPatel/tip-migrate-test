import { DomainBase } from '../domain/domainBase.model';
export interface SpcPwadmin extends DomainBase {
    spcPwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    businessUnit?: string;
    alwRecalcControlLimits?: string;
}