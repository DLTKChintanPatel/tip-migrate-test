import { DomainBase } from '../domain/domainBase.model';
export interface GSecToChType extends DomainBase {
    gsecToChTypePk?: number;
    securityGroup?: string;
    chType?: string;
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