import { DomainBase } from '../domain/domainBase.model';
export interface GSecToCmType extends DomainBase {
    gsecToCmTypePk?: number;
    securityGroup?: string;
    cmType?: string;
    businessUnit?: string;
    denyCreate?: string;
    denyViewEdit?: string;
    allowCreate?: string;
    allowEdit?: string;
    allowView?: string;
    allowClose?: string;
    dateModified?: string;
    whoModified?: string;
    origBusinessUnit?: string;
}