
export interface ExportLicenseQueryRequestDTO {
    businessUnit?: string;
    exportLicense?: string;
    exportLicenseDesc?: string;
    exportAgency?: string;
    exportDestCountry?: string;
    exportDatePreparedFrom?: string;
    exportDatePreparedTo?: string;
    exportDateValidFrom?: string;
    exportDateValidTo?: string;
    exportType?: string;
    pmddtcCode?: string;
    RStatus?: string;
    includeChildBU?: boolean;
    exportClassificationUs?: string;
    exportClassificationUk?: string;
}