import { BaseDTO } from '../dto/baseDTO.model';
import { AcExportLicense } from '../domain/acExportLicense.model';
import { AcExportLicenseDetailDTO } from '../dto/acExportLicenseDetailDTO.model';
export interface ExportLicenseGetResponseDTO extends BaseDTO {
    exportLicenseRecord?: AcExportLicense;
    exportLicenseRelations?: AcExportLicenseDetailDTO[];
}