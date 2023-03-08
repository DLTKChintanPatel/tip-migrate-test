import { DomainBase } from '../domain/domainBase.model';
export interface GSecToCaType extends DomainBase {
    gsecToCaTypePk?: number;
    securityGroup?: string;
    caType?: string;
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