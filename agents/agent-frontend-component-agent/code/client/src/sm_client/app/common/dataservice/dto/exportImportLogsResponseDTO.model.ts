import { BaseDTO } from '../dto/baseDTO.model';
import { GExportImportLog } from '../domain/gExportImportLog.model';
export interface ExportImportLogsResponseDTO extends BaseDTO {
    logs?: GExportImportLog[];
    totalCount?: number;
}