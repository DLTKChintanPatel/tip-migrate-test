import { DomainBase } from '../domain/domainBase.model';
export interface GSecToAmType extends DomainBase {
    gsecToAmTypePk?: number;
    securityGroup?: string;
    auditTypeCode?: string;
    businessUnit?: string;
    denyCreate?: string;
    denyViewEdit?: string;
    allowCreate?: string;
    allowEdit?: string;
    allowView?: string;
    dateModified?: string;
    whoModified?: string;
    origBusinessUnit?: string;
}