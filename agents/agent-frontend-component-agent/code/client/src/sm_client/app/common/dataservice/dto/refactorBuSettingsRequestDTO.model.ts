import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ExportBuSettingsRequestDTO } from '../dto/exportBuSettingsRequestDTO.model';
export interface RefactorBuSettingsRequestDTO extends BaseRequestDTO {
    exportReqDTO?: ExportBuSettingsRequestDTO;
    module?: string;
    type?: string;
    selectedExportOption?: string;
}