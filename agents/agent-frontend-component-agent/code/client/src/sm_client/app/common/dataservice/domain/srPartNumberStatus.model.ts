import { DomainBase } from '../domain/domainBase.model';
export interface SrPartNumberStatus extends DomainBase {
    srPartNumberStatusPk?: number;
    supplierNumber?: string;
    partNumber?: string;
    supplierStatus?: string;
    siteCode?: string;
    whoModified?: string;
    dateModified?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: Date;
    businessUnit?: string;
    effectiveFrom?: Date;
    effectiveTo?: Date;
    usesSubTierSuppliers?: string;
}