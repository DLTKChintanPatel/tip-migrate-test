import { DomainBase } from '../domain/domainBase.model';
export interface GSecToSprType extends DomainBase {
    gsecToSprTypePk?: number;
    securityGroup?: string;
    sprType?: string;
    businessUnit?: string;
    denyCreate?: string;
    denyViewEdit?: string;
    allowCreate?: string;
    allowEdit?: string;
    allowView?: string;
    allowClose?: string;
    dateModified?: string;
    whoModified?: string;
}