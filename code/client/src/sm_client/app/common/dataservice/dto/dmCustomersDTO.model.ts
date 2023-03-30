import { GCustomer } from '../domain/gCustomer.model';
export interface DmCustomersDTO extends GCustomer {
    gdmCustomerRelPk?: number;
    dmDocumentPk?: number;
    customerPk?: number;
    siteId?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    address1?: string;
    address2?: string;
    address3?: string;
    address4?: string;
    state?: string;
    institution?: string;
    notification?: string;
}