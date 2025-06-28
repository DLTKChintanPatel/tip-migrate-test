import { DomainBase } from '../domain/domainBase.model';
export interface GSecToRskType extends DomainBase {
    gsecToRskTypePk?: number;
    securityGroup?: string;
    rskType?: string;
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