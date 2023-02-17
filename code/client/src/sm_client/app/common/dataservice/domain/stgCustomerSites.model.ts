import { StgBase } from '../domain/stgBase.model';
export interface StgCustomerSites extends StgBase {
    customerSitesId?: number;
    customerNumber?: string;
    hostAddressId?: string;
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
    institution?: string;
    useForComplaintReport?: string;
    address5?: string;
    address6?: string;
    customerName2?: string;
}