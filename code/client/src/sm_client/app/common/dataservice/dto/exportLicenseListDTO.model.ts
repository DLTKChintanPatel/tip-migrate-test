import { BaseDTO } from '../dto/baseDTO.model';
import { AcExportLicense } from '../domain/acExportLicense.model';
export interface ExportLicenseListDTO extends BaseDTO {
    exportLicenseList?: AcExportLicense[];
}