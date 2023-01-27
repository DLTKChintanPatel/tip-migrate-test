import { BaseDTO } from '../dto/baseDTO.model';
import { AcExportLicenseAudit } from '../domain/acExportLicenseAudit.model';
export interface ExportLicenseAuditTrailListResponseDTO extends BaseDTO {
    exportLicenseHistoryList?: AcExportLicenseAudit[];
}