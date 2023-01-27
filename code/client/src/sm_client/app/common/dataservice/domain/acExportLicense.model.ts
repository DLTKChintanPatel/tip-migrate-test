import { DomainBase } from '../domain/domainBase.model';
export interface AcExportLicense extends DomainBase {
    acExportLicensePk?: number;
    elsn?: number;
    exportLicense?: string;
    exportLicenseDesc?: string;
    businessUnit?: string;
    exportAgency?: string;
    exportDestCountry?: string;
    exportType?: string;
    exportDatePrepared?: Date;
    exportDateValid?: Date;
    pmddtcCode?: string;
    dateModified?: Date;
    whoModified?: string;
    revision?: number;
    exportCommentMtsn?: number;
    attachmentGrp?: number;
    RStatus?: string;
    isLicenseDeleted?: string;
    exportClassificationUs?: string;
    exportClassificationUk?: string;
}