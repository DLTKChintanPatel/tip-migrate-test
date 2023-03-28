import { DomainBase } from '../domain/domainBase.model';
export interface GDmVendorRel extends DomainBase {
    GDmVendorRelPk?: number;
    dmsn?: number;
    supplier?: string;
    siteCode?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    dmsnBusinessUnit?: string;
    notification?: string;
}