import { DomainBase } from '../domain/domainBase.model';
export interface GSecToFmeType extends DomainBase {
    gsecToFmeTypePk?: number;
    securityGroup?: string;
    fmeType?: string;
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