import { DomainBase } from '../domain/domainBase.model';
export interface GSecToApprGrp extends DomainBase {
    gsecToApprGrpPk?: number;
    securityGroup?: string;
    approvalGroup?: string;
    businessUnit?: string;
    dateModified?: string | any;
    whoModified?: string;
    origBusinessUnit?: string;
}