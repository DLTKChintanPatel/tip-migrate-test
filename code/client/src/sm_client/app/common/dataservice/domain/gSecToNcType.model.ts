import { DomainBase } from '../domain/domainBase.model';
export interface GSecToNcType extends DomainBase {
    gsecToNcTypePk?: number;
    securityGroup?: string;
    ncType?: string;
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