import { AcExportLicense } from '../domain/acExportLicense.model';
import { AcExportLicenseDetailDTO } from '../dto/acExportLicenseDetailDTO.model';
export interface ExportLicenseUpdateRequestDTO {
    exportLicenseRecord?: AcExportLicense;
    exportLicenseRelations?: AcExportLicenseDetailDTO[];
    loginId?: string;
    isNew?: boolean;
    isDeleting?: boolean;
    isReactivate?: boolean;
    isCommentUpdating?: boolean;
    commentText?: string;
}