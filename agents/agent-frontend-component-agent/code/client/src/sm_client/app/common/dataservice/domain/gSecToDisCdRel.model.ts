import { DomainBase } from '../domain/domainBase.model';
export interface GSecToDisCdRel extends DomainBase {
    gsecToDisCdRelPk?: number;
    securityGroup?: string;
    disCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    dateModified?: string | Date;
    whoModified?: string;
}