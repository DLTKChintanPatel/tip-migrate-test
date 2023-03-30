import { BaseDTO } from './baseDTO.model';

export interface FindFormCustomerResponseDTO extends BaseDTO {
    customer?: string;
    customerName?: string;
    customerName2?: string;
    city?: string;
    state?: string;
    country?: string;
    hostAddressId?: string;
    businessUnit?: string;
    address1?: string;
    address2?: string;
    address3?: string;
    address4?: string;
    province?: string;
    postalCode?: string;
    phoneNumber?: string;
    faxNumber?: string;
    emailAddress?: string;
    institution?: string;
    siteId?: number;
    notification?: string;
}