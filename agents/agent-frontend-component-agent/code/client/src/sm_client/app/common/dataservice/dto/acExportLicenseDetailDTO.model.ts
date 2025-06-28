import { AcExportLicenseDetail } from '../domain/acExportLicenseDetail.model';
export interface AcExportLicenseDetailDTO extends AcExportLicenseDetail {
    partDesc?: string;
    partType?: string;
    firstname?: string;
    lastname?: string;
    countryName?: string;
}