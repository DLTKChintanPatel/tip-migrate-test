import { DomainBase } from '../domain/domainBase.model';
export interface GSecToApqType extends DomainBase {
    gsecToApqTypePk?: number;
    securityGroup?: string;
    apqType?: string;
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