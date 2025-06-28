import { DomainBase } from '../domain/domainBase.model';
export interface GSecToDmType extends DomainBase {
    gsecToDmTypePk?: number;
    securityGroup?: string;
    dmTypeCode?: string;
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