import { DomainBase } from '../domain/domainBase.model';
export interface AcExportLicenseAudit extends DomainBase {
    acExportLicenseAuditPk?: number;
    elsn?: number;
    exportLicense?: string;
    exportLicenseDesc?: string;
    businessUnit?: string;
    exportAgency?: string;
    exportDestCountry?: string;
    exportType?: string;
    exportDatePrepared?: string;
    exportDateValid?: string;
    pmddtcCode?: string;
    dateModified?: string;
    whoModified?: string;
    revision?: number;
    exportCommentMtsn?: number;
    attachmentGrp?: number;
    rstatus?: string;
    isLicenseDeleted?: string;
    acExportLicensePk?: number;
    exportClassificationUs?: string;
    exportClassificationUk?: string;
}