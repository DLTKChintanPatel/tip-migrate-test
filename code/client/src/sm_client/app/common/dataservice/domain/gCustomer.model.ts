import { DomainBase } from '../domain/domainBase.model';
export interface GCustomer extends DomainBase {
    gcustomerPk?: number;
    businessUnit?: string;
    customerNumber?: string;
    customerName?: string;
    hostCustomerId?: string;
    RStatus?: string;
    appliesToFracas?: string;
    dateLastLogin?: string;
    issuingAgencyCode?: string;
    enterpriseIdentifier?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: string;
}