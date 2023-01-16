import { DomainBase } from '../domain/domainBase.model';
export interface AcExportLicenseDetail extends DomainBase {
    acExportLicenseDetailPk?: number;
    detailElsn?: number;
    elsn?: number;
    revision?: number;
    recordType?: string;
    partNumber?: string;
    partType?: string;
    loginid?: string;
    permission?: string;
    countryCode?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
}