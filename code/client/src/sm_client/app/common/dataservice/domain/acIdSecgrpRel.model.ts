import { DomainBase } from '../domain/domainBase.model';
export interface AcIdSecgrpRel extends DomainBase {
    acIdSecgrpRelPk?: number;
    loginid?: string;
    securityGroup?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    recordStatus?: string;
    allowMaintainPublicGrids?: string;
    primarySecGroup?: string;
}