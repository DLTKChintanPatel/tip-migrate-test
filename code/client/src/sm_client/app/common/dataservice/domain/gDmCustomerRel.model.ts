import { DomainBase } from '../domain/domainBase.model';
export interface GDmCustomerRel extends DomainBase {
    gCustomerPk?: number;
    dmDocumentPk?: number;
    siteId?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    customer?: string;
    notification?: string;
    dmsn?: number;
}