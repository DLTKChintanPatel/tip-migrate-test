import { DomainBase } from '../domain/domainBase.model';
export interface GCustomerSiteContacts extends DomainBase {
    gcustomerSiteContactsPk?: number;
    contactId?: number;
    businessUnit?: string;
    customerNumber?: string;
    siteId?: number;
    lastName?: string;
    firstName?: string;
    phoneNumber?: string;
    faxNumber?: string;
    emailAddress?: string;
    hostContactId?: string;
    RStatus?: string;
    hostAddressId?: string;
}