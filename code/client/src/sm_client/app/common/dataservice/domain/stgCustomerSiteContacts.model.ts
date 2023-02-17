import { StgBase } from '../domain/stgBase.model';
export interface StgCustomerSiteContacts extends StgBase {
    customerSiteContactsId?: number;
    customerNumber?: string;
    hostAddressId?: string;
    hostContactId?: string;
    lastName?: string;
    firstName?: string;
    phoneNumber?: string;
    faxNumber?: string;
    emailAddress?: string;
}