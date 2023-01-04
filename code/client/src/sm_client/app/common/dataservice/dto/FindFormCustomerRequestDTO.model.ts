import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormCustomerRequestDTO extends BaseRequestDTO {
    customer?: string;
    customerName?: string;
    customerName2?: string;
    city?: string;
    state?: string;
    country?: string;
    hostAddressId?: string;
    appliesToFracas?: string;
    siteId?: number;
    siteIdSpecificSite?: boolean;
}