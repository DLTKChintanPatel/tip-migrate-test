import { DomainBase } from '../domain/domainBase.model';
export interface GCustomerSites extends DomainBase {
    gcustomerSitesPk?: number;
    siteId?: number;
    businessUnit?: string;
    customerNumber?: string;
    address1?: string;
    address2?: string;
    address3?: string;
    address4?: string;
    city?: string;
    state?: string;
    county?: string;
    province?: string;
    country?: string;
    postalCode?: string;
    location?: string;
    phoneNumber?: string;
    faxNumber?: string;
    emailAddress?: string;
    hostAddressId?: string;
    institution?: string;
    RStatus?: string;
    useForComplaintReport?: string;
    address5?: string;
    address6?: string;
    customerName2?: string;
}